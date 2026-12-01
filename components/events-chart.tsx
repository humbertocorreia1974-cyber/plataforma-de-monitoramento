'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export type EventsChartDatum = {
  hora: string;
  total: number;
  escalados: number;
};

type Props = {
  data: EventsChartDatum[];
};

export function EventsChart({ data }: Props) {
  const totalGeral = data.reduce((acc, d) => acc + d.total, 0);

  if (totalGeral === 0) {
    return (
      <div className="flex h-[240px] items-center justify-center rounded-lg border border-border bg-surface/40 px-4 text-center text-sm text-fg-muted">
        Nenhum evento nas últimas 24 horas — as câmeras estão tranquilas.
      </div>
    );
  }

  const pico = data.reduce(
    (acc, d) => (d.total > acc.total ? d : acc),
    data[0]
  );

  return (
    <figure className="w-full">
      <figcaption className="sr-only">
        Gráfico de barras empilhadas com o total de eventos e quantos foram
        escalados em cada hora das últimas 24 horas.
      </figcaption>
      <div className="h-[240px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="hsl(var(--border))"
              vertical={false}
            />
            <XAxis
              dataKey="hora"
              tick={{ fontSize: 12, fill: 'hsl(var(--fg-muted))' }}
              tickLine={false}
              axisLine={{ stroke: 'hsl(var(--border))' }}
              interval={2}
            />
            <YAxis
              tick={{ fontSize: 12, fill: 'hsl(var(--fg-muted))' }}
              tickLine={false}
              axisLine={{ stroke: 'hsl(var(--border))' }}
              allowDecimals={false}
              width={32}
            />
            <Tooltip
              cursor={{ fill: 'hsl(var(--border))', opacity: 0.3 }}
              contentStyle={{
                backgroundColor: 'hsl(var(--surface))',
                border: '1px solid hsl(var(--border))',
                borderRadius: 8,
                color: 'hsl(var(--fg))',
                fontSize: 13,
              }}
              labelStyle={{ color: 'hsl(var(--fg))', fontSize: 13 }}
              itemStyle={{ fontSize: 13 }}
            />
            <Bar
              dataKey="total"
              name="Eventos"
              stackId="a"
              fill="hsl(var(--brand))"
              radius={[0, 0, 0, 0]}
            />
            <Bar
              dataKey="escalados"
              name="Escalados"
              stackId="a"
              fill="hsl(var(--danger))"
              radius={[3, 3, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-2 text-sm text-fg-muted">
        Pico: {pico.hora} com {pico.total} evento{pico.total === 1 ? '' : 's'}.
      </p>
    </figure>
  );
}
