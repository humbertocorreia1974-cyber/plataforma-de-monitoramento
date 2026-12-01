import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { Card, CardBody, CardTitle } from '@/components/ui/card';
import { EventsChart, type EventsChartDatum } from '@/components/events-chart';

type Kpi = {
  label: string;
  value: string;
  hint: string;
};

type OverviewData = {
  kpis: Kpi[];
  chart: EventsChartDatum[];
  incidents: Array<{
    id: string;
    title: string;
    severity: string;
    siteName: string;
    createdAt: Date;
  }>;
};

function severityClasses(severity: string): string {
  switch (severity) {
    case 'critica':
      return 'border-danger/40 bg-danger/10 text-danger';
    case 'alta':
      return 'border-warning/40 bg-warning/10 text-warning';
    case 'media':
      return 'border-brand/40 bg-brand/10 text-brand';
    case 'baixa':
      return 'border-success/40 bg-success/10 text-success';
    default:
      return 'border-border bg-surface text-fg-muted';
  }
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

function relativeTime(from: Date, now: Date): string {
  const diffMs = now.getTime() - from.getTime();
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return 'agora mesmo';
  if (minutes < 60) return `há ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `há ${hours} h`;
  const days = Math.floor(hours / 24);
  return `há ${days} dia${days === 1 ? '' : 's'}`;
}

async function loadOverview(): Promise<OverviewData> {
  const now = new Date();
  const since24h = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const since7d = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  const [
    events24hTotal,
    events24hEscalados,
    incidentsOpen,
    incidentsCriticalHigh,
    camerasTotal,
    camerasOnline,
    camerasOffline,
    camerasDegraded,
    classifiedRecent,
    recentEvents,
    recentIncidents,
  ] = await Promise.all([
    prisma.event.count({ where: { occurredAt: { gte: since24h } } }),
    prisma.event.count({
      where: { occurredAt: { gte: since24h }, status: 'escalado' },
    }),
    prisma.incident.count({
      where: { status: { in: ['aberto', 'em_analise'] } },
    }),
    prisma.incident.count({
      where: {
        status: { in: ['aberto', 'em_analise'] },
        severity: { in: ['critica', 'alta'] },
      },
    }),
    prisma.camera.count(),
    prisma.camera.count({ where: { status: 'online' } }),
    prisma.camera.count({ where: { status: 'offline' } }),
    prisma.camera.count({ where: { status: 'degradada' } }),
    prisma.event.findMany({
      where: {
        classifiedAt: { gte: since7d, not: null },
        occurredAt: { gte: since7d },
      },
      select: { occurredAt: true, classifiedAt: true },
    }),
    prisma.event.findMany({
      where: { occurredAt: { gte: since24h } },
      select: { occurredAt: true, status: true },
    }),
    prisma.incident.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
      select: {
        id: true,
        title: true,
        severity: true,
        createdAt: true,
        site: { select: { name: true } },
      },
    }),
  ]);

  // Tempo médio de resposta (min) nos últimos 7 dias
  let avgResponseLabel = '—';
  if (classifiedRecent.length > 0) {
    const totalMs = classifiedRecent.reduce((acc, e) => {
      if (!e.classifiedAt) return acc;
      return acc + (e.classifiedAt.getTime() - e.occurredAt.getTime());
    }, 0);
    const avgMin = totalMs / classifiedRecent.length / 60000;
    if (Number.isFinite(avgMin) && avgMin >= 0) {
      avgResponseLabel = `${avgMin.toFixed(1).replace('.', ',')} min`;
    }
  }

  // Buckets por hora (24 itens, da mais antiga para a mais recente)
  const buckets: EventsChartDatum[] = [];
  const bucketIndex = new Map<number, number>();
  const startHour = new Date(now);
  startHour.setMinutes(0, 0, 0);
  startHour.setHours(startHour.getHours() - 23);

  for (let i = 0; i < 24; i++) {
    const d = new Date(startHour.getTime() + i * 60 * 60 * 1000);
    const hora = `${String(d.getHours()).padStart(2, '0')}h`;
    bucketIndex.set(d.getTime(), i);
    buckets.push({ hora, total: 0, escalados: 0 });
  }

  for (const ev of recentEvents) {
    const h = new Date(ev.occurredAt);
    h.setMinutes(0, 0, 0);
    const idx = bucketIndex.get(h.getTime());
    if (idx === undefined) continue;
    buckets[idx].total += 1;
    if (ev.status === 'escalado') buckets[idx].escalados += 1;
  }

  const kpis: Kpi[] = [
    {
      label: 'Eventos nas últimas 24h',
      value: String(events24hTotal),
      hint: `${events24hEscalados} escalado${events24hEscalados === 1 ? '' : 's'}`,
    },
    {
      label: 'Incidentes abertos',
      value: String(incidentsOpen),
      hint: `${incidentsCriticalHigh} de severidade alta/crítica`,
    },
    {
      label: 'Câmeras online',
      value: `${camerasOnline}/${camerasTotal}`,
      hint: `${camerasOffline} offline · ${camerasDegraded} degradada${camerasDegraded === 1 ? '' : 's'}`,
    },
    {
      label: 'Tempo médio de resposta',
      value: avgResponseLabel,
      hint: 'Eventos classificados nos últimos 7 dias',
    },
    {
      label: 'Câmeras offline',
      value: String(camerasOffline),
      hint: 'Precisam de atenção imediata',
    },
    {
      label: 'Câmeras degradadas',
      value: String(camerasDegraded),
      hint: 'Qualidade ou latência comprometida',
    },
  ];

  return {
    kpis,
    chart: buckets,
    incidents: recentIncidents.map((i) => ({
      id: i.id,
      title: i.title,
      severity: i.severity,
      siteName: i.site.name,
      createdAt: i.createdAt,
    })),
  };
}

export async function DashboardOverview() {
  let data: OverviewData | null = null;
  try {
    data = await loadOverview();
  } catch {
    data = null;
  }

  const now = new Date();

  return (
    <section aria-labelledby="overview-heading" className="space-y-6">
      <div>
        <h2
          id="overview-heading"
          className="font-display text-xl font-semibold text-fg sm:text-2xl"
        >
          Visão geral da operação
        </h2>
        <p className="mt-1 text-sm text-fg-muted">
          Indicadores em tempo real da central — atualizados a cada carregamento.
        </p>
      </div>

      {!data ? (
        <Card>
          <CardBody>
            <CardTitle>Não foi possível carregar os indicadores agora.</CardTitle>
            <p className="mt-2 text-sm text-fg-muted">
              Tente recarregar a página em instantes. Se o problema persistir, avise o time de TI.
            </p>
          </CardBody>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.kpis.map((kpi) => (
              <Card key={kpi.label}>
                <CardBody>
                  <p className="text-sm text-fg-muted">{kpi.label}</p>
                  <p className="mt-2 font-display text-3xl font-semibold text-fg">
                    {kpi.value}
                  </p>
                  <p className="mt-1 text-sm text-fg-muted">{kpi.hint}</p>
                </CardBody>
              </Card>
            ))}
          </div>

          <Card>
            <CardBody>
              <CardTitle>Eventos por hora (últimas 24h)</CardTitle>
              <div className="mt-4">
                <EventsChart data={data.chart} />
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <CardTitle>Últimos incidentes</CardTitle>
              {data.incidents.length === 0 ? (
                <p className="mt-3 text-sm text-fg-muted">
                  Nenhum incidente registrado até agora — tudo sob controle.
                </p>
              ) : (
                <ul className="mt-3 divide-y divide-border">
                  {data.incidents.map((inc) => (
                    <li key={inc.id} className="py-3 first:pt-0 last:pb-0">
                      <Link
                        href={`/incidentes/${inc.id}`}
                        className="flex flex-wrap items-center gap-2 rounded-md px-1 py-1 text-fg hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                      >
                        <span
                          className={`rounded-full border px-2 py-0.5 text-xs font-medium ${severityClasses(
                            inc.severity
                          )}`}
                        >
                          {severityLabel(inc.severity)}
                        </span>
                        <span className="text-sm font-medium">{inc.title}</span>
                        <span className="text-sm text-fg-muted">· {inc.siteName}</span>
                        <span className="ml-auto text-sm text-fg-muted">
                          {relativeTime(inc.createdAt, now)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </CardBody>
          </Card>
        </>
      )}
    </section>
  );
}
