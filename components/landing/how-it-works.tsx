const STEPS = [
  {
    n: "01",
    title: "Cadastre sites e câmeras",
    body: "Informe os endereços das câmeras que você já tem — sem trocar hardware nem contratar novo gravador.",
  },
  {
    n: "02",
    title: "Instale o conector na rede",
    body: "Um programa leve roda na rede do cliente, filtra o movimento e envia só o que importa para a plataforma.",
  },
  {
    n: "03",
    title: "Opere pela central",
    body: "Fila de eventos em tempo real: classifique pessoa, veículo ou objeto, descarte ou escale para incidente.",
  },
  {
    n: "04",
    title: "Registre e acompanhe",
    body: "Cada ação fica no histórico com autor, horário e IP. Contratos, estoque e assinatura no mesmo painel.",
  },
];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Como funciona</h2>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          Quatro passos entre as câmeras que já existem e uma operação organizada com incidentes rastreáveis.
        </p>
      </div>

      <div className="relative mt-12">
        {/* Linha conectora (desktop) */}
        <div
          aria-hidden
          className="absolute left-0 right-0 top-5 hidden h-px bg-gradient-to-r from-teal-400/0 via-teal-400/40 to-teal-400/0 lg:block"
        />
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <li key={s.n} className="relative">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-teal-400/40 bg-[#05080f] font-mono text-sm font-semibold text-teal-300">
                {s.n}
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
