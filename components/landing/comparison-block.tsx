import { Check, X, Lock, Unlock } from "lucide-react";

const CLOSED = [
  "Você fica preso ao hardware e ao gravador da marca",
  "Cada marca exige seu próprio app para ver as câmeras",
  "Trocar de fornecedor costuma significar trocar tudo",
  "Filtro de movimento limitado e sem classificação",
  "Sem trilha de auditoria de quem viu o quê",
  "Escalar um evento para incidente é manual e informal",
];

const OPEN = [
  "Funciona com as câmeras IP que você já tem instaladas",
  "Compatível com qualquer marca que fale ONVIF/RTSP",
  "Uma central única para câmeras de marcas diferentes",
  "Filtro de movimento com classificação de pessoas e veículos",
  "Trilha de auditoria de cada evento e incidente",
  "Escalada para incidente registrada dentro da plataforma",
];

export function ComparisonBlock() {
  return (
    <section className="border-y border-white/10 bg-white/[0.02]">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-400/10 px-3 py-1 text-[13px] font-medium text-teal-200">
            <Unlock className="h-3.5 w-3.5" aria-hidden />
            Aberto por padrão
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Sistema fechado vs. plataforma aberta
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            A diferença não é só de preço: é de liberdade. Veja o que muda quando a operação deixa de depender de uma
            marca de câmera.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {/* Sistema fechado */}
          <div className="rounded-xl border border-white/10 bg-[#0a1018] p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-400/10 ring-1 ring-rose-400/25">
                <Lock className="h-4 w-4 text-rose-300" aria-hidden />
              </div>
              <h3 className="text-base font-semibold text-white">Sistema fechado de câmeras</h3>
            </div>
            <ul className="space-y-3">
              {CLOSED.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                  <X
                    className="mt-0.5 h-4 w-4 shrink-0 text-rose-400"
                    aria-label="Desvantagem"
                    role="img"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Plataforma aberta */}
          <div className="rounded-xl border border-teal-400/25 bg-teal-400/[0.04] p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-400/10 ring-1 ring-teal-400/25">
                <Unlock className="h-4 w-4 text-teal-300" aria-hidden />
              </div>
              <h3 className="text-base font-semibold text-white">Plataforma aberta</h3>
            </div>
            <ul className="space-y-3">
              {OPEN.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-200">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-teal-300"
                    aria-label="Vantagem"
                    role="img"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
