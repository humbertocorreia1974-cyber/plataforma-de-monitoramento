const AUDIENCES = [
  {
    title: "Empresas de monitoramento",
    body: "Centralize clientes, sites, câmeras e contratos. A fila de eventos com classificação e escalada organiza o trabalho dos operadores e deixa tudo auditável.",
    src: "/photos/photo-1.jpg",
    alt: "Operador acompanhando câmeras em uma central de monitoramento",
  },
  {
    title: "Condomínios",
    body: "Use as câmeras já instaladas nas áreas comuns. O filtro de movimento reduz ruído e o síndico acompanha incidentes com histórico de quem tratou cada caso.",
    src: "/photos/photo-2.jpg",
    alt: "Câmera de segurança instalada em área comum de condomínio",
  },
  {
    title: "Comércio e indústria",
    body: "Reconhecimento de pessoas e veículos em pátios, docas e acessos. Regras de detecção por site e alertas push para o responsável certo.",
    src: "/photos/photo-3.jpg",
    alt: "Câmera IP monitorando pátio de comércio ou indústria",
  },
];

export function AudienceSection() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Para quem é</h2>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          Feito para quem opera segurança com várias câmeras e precisa de processo, não de mais uma tela solta.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {AUDIENCES.map((a) => (
          <article
            key={a.title}
            className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={a.src}
                alt={a.alt}
                className="h-full w-full object-cover opacity-90"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05080f] via-transparent to-transparent" />
            </div>
            <div className="p-5">
              <h3 className="text-base font-semibold text-white">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{a.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
