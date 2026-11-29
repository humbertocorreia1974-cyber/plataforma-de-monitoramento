import { HelpCircle } from "lucide-react";

const FAQ = [
  {
    q: "Quais câmeras são compatíveis?",
    a: "Câmeras IP que falem ONVIF ou RTSP. Na prática, isso cobre a maioria das marcas usadas em condomínios, lojas e indústrias — você não precisa trocar o hardware que já está instalado.",
  },
  {
    q: "O que é o filtro de movimento?",
    a: "É a etapa que roda na ponta: a plataforma só analisa a imagem quando algo se mexe. Isso reduz banda e processamento, porque não é preciso transmitir vídeo o tempo todo para a central.",
  },
  {
    q: "Como funcionam os incidentes e a escalada?",
    a: "O operador vê o evento na fila, classifica (pessoa, veículo, outro), descarta ou escala para incidente. Cada passo fica registrado com autor, horário e IP de origem, formando a trilha de auditoria.",
  },
  {
    q: "Onde ficam as imagens dos eventos?",
    a: "As imagens do evento ficam armazenadas no servidor da própria operação, junto com o registro do evento. O acesso é controlado por perfil: cada cliente vê apenas os próprios sites.",
  },
  {
    q: "Como começar?",
    a: "Crie sua conta, cadastre o cliente, o site e as câmeras (endereço RTSP/ONVIF), e comece a operar a fila de eventos. Não é necessário trocar gravador nem instalar app de fabricante.",
  },
];

export function FaqSection() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-400/10 px-3 py-1 text-[13px] font-medium text-teal-200">
          <HelpCircle className="h-3.5 w-3.5" aria-hidden />
          Perguntas frequentes
        </span>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Dúvidas comuns antes de começar
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          Respostas diretas sobre compatibilidade, funcionamento e o que acontece com as imagens dos eventos.
        </p>
      </div>

      <div className="mt-10 space-y-3">
        {FAQ.map((item) => (
          <details
            key={item.q}
            className="group rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 transition-colors open:border-teal-400/30 open:bg-white/[0.05]"
          >
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-white marker:hidden">
              <span>{item.q}</span>
              <span
                aria-hidden
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/15 text-slate-300 transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
