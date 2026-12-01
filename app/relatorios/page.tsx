import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { Card, CardBody, CardTitle } from '@/components/ui/card';
import { PrintButton } from '@/components/print-button';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Relatórios | Plataforma de Monitoramento',
  description: 'Relatório mensal de eventos, incidentes e disponibilidade por cliente.',
};

type SearchParams = {
  cliente?: string;
  mes?: string;
};

function parseMonth(mes: string | undefined): { year: number; month: number; label: string; start: Date; end: Date } {
  const now = new Date();
  let year = now.getFullYear();
  let month = now.getMonth(); // 0-11

  if (mes && /^\d{4}-\d{2}$/.test(mes)) {
    const [y, m] = mes.split('-').map(Number);
    if (y >= 1970 && y <= 9999 && m >= 1 && m <= 12) {
      year = y;
      month = m - 1;
    }
  }

  const start = new Date(year, month, 1, 0, 0, 0, 0);
  const end = new Date(year, month + 1, 1, 0, 0, 0, 0);
  const label = start.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
  return { year, month, label, start, end };
}

function severityLabel(severity: string): string {
  switch (severity) {
    case 'critica':
      return 'Crítica';
    case 'alta':
      return 'Alta';
    case 'media':
      return 'Média';
    case 'baixa':
      return 'Baixa';
    default:
      return severity;
  }
}

export default async function RelatoriosPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect('/login');
  const role = (session.user as { role?: string }).role ?? 'user';
  if (!['admin', 'operador'].includes(role)) redirect('/');

  const clients = await prisma.client.findMany({
    orderBy: { name: 'asc' },
    select: { id: true, name: true },
  });

  const selectedClientId =
    searchParams.cliente && clients.some((c) => c.id === searchParams.cliente)
      ? searchParams.cliente
      : undefined;

  const period = parseMonth(searchParams.mes);
  const mesInputValue = `${period.year}-${String(period.month + 1).padStart(2, '0')}`;

  let report = null as null | {
    clientName: string;
    totalEvents: number;
    totalEscalados: number;
    incidentsBySeverity: Record<string, number>;
    totalIncidents: number;
    avgResolutionHours: string;
    camerasOffline: number;
    camerasTotal: number;
    perSite: Array<{
      siteId: string;
      siteName: string;
      events: number;
      escalados: number;
      incidents: number;
    }>;
  };

  if (selectedClientId) {
    const client = await prisma.client.findUnique({
      where: { id: selectedClientId },
      select: { id: true, name: true },
    });

    if (client) {
      const [sites, eventsAgg, escaladosAgg, incidents, camerasTotal, camerasOffline, resolvedIncidents] =
        await Promise.all([
          prisma.site.findMany({
            where: { clientId: client.id },
            select: { id: true, name: true },
            orderBy: { name: 'asc' },
          }),
          prisma.event.groupBy({
            by: ['siteId'],
            where: {
              occurredAt: { gte: period.start, lt: period.end },
              site: { clientId: client.id },
            },
            _count: { _all: true },
          }),
          prisma.event.groupBy({
            by: ['siteId'],
            where: {
              occurredAt: { gte: period.start, lt: period.end },
              status: 'escalado',
              site: { clientId: client.id },
            },
            _count: { _all: true },
          }),
          prisma.incident.groupBy({
            by: ['severity'],
            where: {
              clientId: client.id,
              createdAt: { gte: period.start, lt: period.end },
            },
            _count: { _all: true },
          }),
          prisma.camera.count({
            where: { site: { clientId: client.id } },
          }),
          prisma.camera.count({
            where: { site: { clientId: client.id }, status: 'offline' },
          }),
          prisma.incident.findMany({
            where: {
              clientId: client.id,
              resolvedAt: { gte: period.start, lt: period.end },
            },
            select: { createdAt: true, resolvedAt: true },
          }),
        ]);

      const eventsBySite = new Map<string, number>();
      for (const row of eventsAgg) {
        eventsBySite.set(row.siteId, row._count._all);
      }
      const escaladosBySite = new Map<string, number>();
      for (const row of escaladosAgg) {
        escaladosBySite.set(row.siteId, row._count._all);
      }

      const incidentsBySite = await prisma.incident.groupBy({
        by: ['siteId'],
        where: {
          clientId: client.id,
          createdAt: { gte: period.start, lt: period.end },
        },
        _count: { _all: true },
      });
      const incidentsBySiteMap = new Map<string, number>();
      for (const row of incidentsBySite) {
        incidentsBySiteMap.set(row.siteId, row._count._all);
      }

      const perSite = sites.map((s) => ({
        siteId: s.id,
        siteName: s.name,
        events: eventsBySite.get(s.id) ?? 0,
        escalados: escaladosBySite.get(s.id) ?? 0,
        incidents: incidentsBySiteMap.get(s.id) ?? 0,
      }));

      const totalEvents = perSite.reduce((acc, s) => acc + s.events, 0);
      const totalEscalados = perSite.reduce((acc, s) => acc + s.escalados, 0);

      const incidentsBySeverity: Record<string, number> = {};
      let totalIncidents = 0;
      for (const row of incidents) {
        incidentsBySeverity[row.severity] = row._count._all;
        totalIncidents += row._count._all;
      }

      let avgResolutionHours = '—';
      if (resolvedIncidents.length > 0) {
        const totalMs = resolvedIncidents.reduce((acc, i) => {
          if (!i.resolvedAt) return acc;
          return acc + (i.resolvedAt.getTime() - i.createdAt.getTime());
        }, 0);
        const avgH = totalMs / resolvedIncidents.length / (1000 * 60 * 60);
        if (Number.isFinite(avgH) && avgH >= 0) {
          avgResolutionHours = `${avgH.toFixed(1).replace('.', ',')} h`;
        }
      }

      report = {
        clientName: client.name,
        totalEvents,
        totalEscalados,
        incidentsBySeverity,
        totalIncidents,
        avgResolutionHours,
        camerasOffline,
        camerasTotal,
        perSite,
      };
    }
  }

  const generatedAt = new Date().toLocaleString('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  });

  return (
    <main className="min-h-screen bg-bg px-4 py-8 sm:px-6 lg:px-8 print:bg-white print:text-black">
      <div className="mx-auto max-w-5xl">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-3 print:mb-4">
          <div>
            <h1 className="font-display text-2xl font-semibold text-fg sm:text-3xl print:text-black">
              Relatórios
            </h1>
            <p className="mt-1 text-sm text-fg-muted print:text-black">
              Gere o relatório mensal de um cliente — eventos, incidentes, tempo de resolução e câmeras offline.
            </p>
          </div>
          <PrintButton />
        </header>

        <Card className="mb-6 print:border-gray-300 print:bg-white">
          <CardBody>
            <form method="get" className="grid gap-4 sm:grid-cols-[1fr_auto_auto] sm:items-end">
              <div>
                <label htmlFor="cliente" className="mb-1 block text-sm font-medium text-fg print:text-black">
                  Cliente
                </label>
                <select
                  id="cliente"
                  name="cliente"
                  defaultValue={selectedClientId ?? ''}
                  className="min-h-[40px] w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-fg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand print:border-gray-300 print:bg-white print:text-black"
                >
                  <option value="">Selecione um cliente…</option>
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="mes" className="mb-1 block text-sm font-medium text-fg print:text-black">
                  Mês
                </label>
                <input
                  id="mes"
                  name="mes"
                  type="month"
                  defaultValue={mesInputValue}
                  className="min-h-[40px] rounded-md border border-border bg-surface px-3 py-2 text-sm text-fg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand print:border-gray-300 print:bg-white print:text-black"
                />
              </div>
              <button
                type="submit"
                className="min-h-[40px] rounded-md bg-brand px-4 py-2 text-sm font-medium text-brand-fg hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand print:hidden"
              >
                Gerar relatório
              </button>
            </form>
          </CardBody>
        </Card>

        {!selectedClientId ? (
          <Card className="print:border-gray-300 print:bg-white">
            <CardBody>
              <CardTitle className="print:text-black">Selecione um cliente</CardTitle>
              <p className="mt-2 text-sm text-fg-muted print:text-black">
                Escolha um cliente e o mês desejado no formulário acima para gerar o relatório mensal.
              </p>
            </CardBody>
          </Card>
        ) : !report ? (
          <Card className="print:border-gray-300 print:bg-white">
            <CardBody>
              <CardTitle className="print:text-black">Cliente não encontrado</CardTitle>
              <p className="mt-2 text-sm text-fg-muted print:text-black">
                Não foi possível localizar o cliente selecionado. Tente novamente.
              </p>
            </CardBody>
          </Card>
        ) : (
          <div className="space-y-6">
            <Card className="print:border-gray-300 print:bg-white">
              <CardBody>
                <h2 className="font-display text-xl font-semibold text-fg print:text-black">
                  {report.clientName}
                </h2>
                <p className="mt-1 text-sm text-fg-muted print:text-black">
                  Período: {period.label}
                </p>
              </CardBody>
            </Card>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Card className="print:border-gray-300 print:bg-white">
                <CardBody>
                  <p className="text-sm text-fg-muted print:text-black">Eventos no mês</p>
                  <p className="mt-2 font-display text-3xl font-semibold text-fg print:text-black">
                    {report.totalEvents}
                  </p>
                  <p className="mt-1 text-sm text-fg-muted print:text-black">
                    {report.totalEscalados} escalado{report.totalEscalados === 1 ? '' : 's'}
                  </p>
                </CardBody>
              </Card>
              <Card className="print:border-gray-300 print:bg-white">
                <CardBody>
                  <p className="text-sm text-fg-muted print:text-black">Incidentes no mês</p>
                  <p className="mt-2 font-display text-3xl font-semibold text-fg print:text-black">
                    {report.totalIncidents}
                  </p>
                  <p className="mt-1 text-sm text-fg-muted print:text-black">
                    {Object.keys(report.incidentsBySeverity).length === 0
                      ? 'Sem incidentes registrados'
                      : Object.entries(report.incidentsBySeverity)
                          .map(([sev, n]) => `${severityLabel(sev)}: ${n}`)
                          .join(' · ')}
                  </p>
                </CardBody>
              </Card>
              <Card className="print:border-gray-300 print:bg-white">
                <CardBody>
                  <p className="text-sm text-fg-muted print:text-black">Tempo médio de resolução</p>
                  <p className="mt-2 font-display text-3xl font-semibold text-fg print:text-black">
                    {report.avgResolutionHours}
                  </p>
                  <p className="mt-1 text-sm text-fg-muted print:text-black">
                    Incidentes resolvidos no período
                  </p>
                </CardBody>
              </Card>
              <Card className="print:border-gray-300 print:bg-white">
                <CardBody>
                  <p className="text-sm text-fg-muted print:text-black">Câmeras offline agora</p>
                  <p className="mt-2 font-display text-3xl font-semibold text-fg print:text-black">
                    {report.camerasOffline}
                  </p>
                  <p className="mt-1 text-sm text-fg-muted print:text-black">
                    de {report.camerasTotal} câmera{report.camerasTotal === 1 ? '' : 's'} do cliente
                  </p>
                </CardBody>
              </Card>
            </div>

            <Card className="print:border-gray-300 print:bg-white">
              <CardBody>
                <CardTitle className="print:text-black">Detalhamento por site</CardTitle>
                {report.perSite.length === 0 ? (
                  <p className="mt-3 text-sm text-fg-muted print:text-black">
                    Este cliente não possui sites cadastrados.
                  </p>
                ) : (
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-border text-left print:border-gray-300">
                          <th className="py-2 pr-3 font-medium text-fg print:text-black">Site</th>
                          <th className="py-2 pr-3 text-right font-medium text-fg print:text-black">Eventos</th>
                          <th className="py-2 pr-3 text-right font-medium text-fg print:text-black">Escalados</th>
                          <th className="py-2 text-right font-medium text-fg print:text-black">Incidentes</th>
                        </tr>
                      </thead>
                      <tbody>
                        {report.perSite.map((s) => (
                          <tr key={s.siteId} className="border-b border-border/60 print:border-gray-300">
                            <td className="py-2 pr-3 text-fg print:text-black">{s.siteName}</td>
                            <td className="py-2 pr-3 text-right text-fg-muted print:text-black">{s.events}</td>
                            <td className="py-2 pr-3 text-right text-fg-muted print:text-black">{s.escalados}</td>
                            <td className="py-2 text-right text-fg-muted print:text-black">{s.incidents}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardBody>
            </Card>

            <p className="text-sm text-fg-muted print:text-black">
              Gerado em {generatedAt}.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
