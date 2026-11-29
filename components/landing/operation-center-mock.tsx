import { AlertTriangle, Check, X, ArrowUpRight } from "lucide-react";

type Detection = {
  label: string;
  tone: "teal" | "cyan";
  // posição em % DENTRO do tile, sempre acima da faixa de rótulo (que ocupa ~18% do rodapé)
  top: string;
  left: string;
};

const CAMS: {
  id: string;
  label: string;
  src: string;
  detection: Detection | null;
}[] = [
  {
    id: "CAM 01",
    label: "Portaria",
    src: "/photos/photo-1.jpg",
    detection: { label: "Pessoa 94%", tone: "teal", top: "22%", left: "12%" },
  },
  {
    id: "CAM 02",
    label: "Estacionamento",
    src: "/photos/photo-2.jpg",
    detection: { label: "Veículo 88%", tone: "cyan", top: "48%", left: "58%" },
  },
  {
    id: "CAM 03",
    label: "Corredor A",
    src: "/photos/photo-3.jpg",
    detection: null,
  },
  {
    id: "CAM 04",
    label: "Doca",
    src: "/photos/photo-4.jpg",
    detection: { label: "Pessoa 91%", tone: "teal", top: "40%", left: "20%" },
  },
];

const EVENTS = [
  { time: "14:02:11", cam: "CAM 01 · Portaria", kind: "Pessoa", state: "novo" as const },
  { time: "14:01:47", cam: "CAM 02 · Estacionamento", kind: "Veículo", state: "classificado" as const },
  { time: "14:00:03", cam: "CAM 04 · Doca", kind: "Pessoa", state: "descartado" as const },
];

export function OperationCenterMock() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(30rem_20rem_at_60%_0%,rgba(20,184,166,0.22),transparent_70%)]"
      />
      <div className="mx-auto w-full max-w-[640px] overflow-hidden rounded-2xl border border-white/10 bg-[#0a1018] shadow-2xl shadow-black/50">
        {/* Barra superior */}
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 text-xs font-medium text-slate-300">Central de Operação</span>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-red-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-red-300 ring-1 ring-red-500/30">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400 motion-reduce:animate-none" />
            Ao vivo
          </span>
        </div>

        {/* Mobile: empilha (grid-cols-1). >=lg: duas colunas (câmeras ~58% | eventos), alturas iguais */}
        <div className="grid grid-cols-1 items-stretch gap-3 p-3 lg:grid-cols-[1.15fr_1fr]">
          {/* Grade de câmeras — 2x2 preenchendo toda a altura da coluna */}
          <div className="grid min-h-0 grid-cols-2 grid-rows-2 gap-2">
            {CAMS.map((cam) => (
              <div
                key={cam.id}
                className="relative h-full min-h-[150px] w-full overflow-hidden rounded-lg bg-slate-900 ring-1 ring-white/10"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cam.src}
                  alt={`Imagem da câmera ${cam.id} — ${cam.label}`}
                  className="absolute inset-0 h-full w-full object-cover opacity-90"
                  loading="lazy"
                />
                {/* Gradiente para legibilidade do rótulo no rodapé */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

                {/* Selo REC — pequeno, canto superior esquerdo */}
                <div className="absolute left-1 top-1 flex items-center gap-1 rounded bg-black/60 px-1 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-slate-100 backdrop-blur">
                  <span className="h-1 w-1 rounded-full bg-red-400 motion-safe:animate-pulse" />
                  REC
                </div>

                {/* Caixa de detecção — posicionada em % dentro do tile, acima da faixa de rótulo */}
                {cam.detection && (
                  <div
                    className={`absolute rounded border-2 ${
                      cam.detection.tone === "teal" ? "border-teal-400" : "border-cyan-400"
                    } px-1 py-0.5 text-[11px] font-semibold leading-none text-white shadow-lg motion-safe:animate-[fade-up_0.6s_ease-out_both]`}
                    style={{ top: cam.detection.top, left: cam.detection.left }}
                  >
                    <span
                      className={`rounded px-1 py-0.5 ${
                        cam.detection.tone === "teal" ? "bg-teal-500/90" : "bg-cyan-500/90"
                      }`}
                    >
                      {cam.detection.label}
                    </span>
                  </div>
                )}

                {/* Faixa de rótulo no rodapé — uma linha, truncate, nunca sobreposta */}
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-1 bg-black/60 px-2 py-1 text-[11px] font-medium text-slate-100 backdrop-blur">
                  <span className="truncate">
                    {cam.id} · {cam.label}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Fila de eventos */}
          <div className="flex min-h-0 flex-col rounded-lg border border-white/10 bg-[#070c14]">
            <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Fila de eventos
              </span>
              <span className="rounded-full bg-teal-400/15 px-2 py-0.5 text-[10px] font-semibold text-teal-300">
                3 novos
              </span>
            </div>
            <ul className="divide-y divide-white/5">
              {EVENTS.map((e, i) => (
                <li key={i} className="flex items-start gap-2 px-3 py-2.5">
                  <span className="mt-0.5 font-mono text-[10px] text-slate-500">{e.time}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-medium text-slate-200">{e.cam}</p>
                    <p className="text-[10px] text-slate-400">{e.kind} detectado</p>
                  </div>
                  {e.state === "novo" && (
                    <span className="rounded bg-teal-400/15 px-1.5 py-0.5 text-[9px] font-semibold text-teal-300">
                      novo
                    </span>
                  )}
                  {e.state === "classificado" && (
                    <span className="flex items-center gap-0.5 rounded bg-emerald-400/15 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-300">
                      <Check className="h-2.5 w-2.5" aria-hidden /> ok
                    </span>
                  )}
                  {e.state === "descartado" && (
                    <span className="flex items-center gap-0.5 rounded bg-slate-500/20 px-1.5 py-0.5 text-[9px] font-semibold text-slate-400">
                      <X className="h-2.5 w-2.5" aria-hidden /> desc.
                    </span>
                  )}
                </li>
              ))}
            </ul>

            {/* Incidente escalado */}
            <div className="mt-auto border-t border-white/10 p-2.5">
              <div className="rounded-lg border border-amber-400/30 bg-amber-400/10 p-2.5">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                  <AlertTriangle className="h-3 w-3" aria-hidden />
                  Incidente escalado
                </div>
                <p className="mt-1 text-[11px] leading-snug text-slate-200">
                  CAM 02 · Estacionamento — veículo em área restrita
                </p>
                <div className="mt-1.5 flex items-center gap-1 text-[10px] text-slate-400">
                  <ArrowUpRight className="h-3 w-3" aria-hidden />
                  Escalado por operador · 14:01
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
