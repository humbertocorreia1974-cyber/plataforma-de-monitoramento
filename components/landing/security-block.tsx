import { History, ShieldCheck, UserCheck, FileClock } from "lucide-react";

const POINTS = [
  {
    icon: History,
    title: "Trilha de auditoria",
    body: "Cada evento e incidente guarda quem viu, quem classificou, quem descartou, quando e de qual IP.",
  },
  {
    icon: UserCheck,
    title: "Acesso por perfil",
    body: "Cada cliente enxerga somente os próprios sites; operadores acessam apenas os sites liberados no perfil.",
  },
  {
    icon: ShieldCheck,
    title: "Isolamento por cliente",
    body: "Os dados de um cliente não se misturam com os de outro — sites, câmeras e eventos ficam separados.",
  },
  {
    icon: FileClock,
    title: "Histórico consultável",
    body: "Rever o que aconteceu em um incidente é parte do fluxo: o histórico fica disponível na plataforma.",
  },
];

export function SecurityBlock() {
  return (
    <section className="border-y border-white/10 bg-white/[0.02]">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-400/10 px-3 py-1 text-[13px] font-medium text-teal-200">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
              Segurança e rastreabilidade
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Toda ação fica registrada
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Operação de segurança sem rastro não é operação. A plataforma registra cada passo do tratamento de um
              evento e limita o que cada perfil pode ver e fazer.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {POINTS.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="rounded-xl border border-white/10 bg-[#0a1018] p-5">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-teal-400/10 ring-1 ring-teal-400/25">
                    <Icon className="h-4 w-4 text-teal-300" aria-hidden />
                  </div>
                  <h3 className="text-sm font-semibold text-white">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{p.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
