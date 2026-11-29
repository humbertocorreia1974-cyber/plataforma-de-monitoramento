import Link from "next/link";
import {
  ScanEye,
  Cpu,
  LayoutGrid,
  ShieldCheck,
  Building2,
  ActivitySquare,
  ArrowRight,
  Check,
  X,
} from "lucide-react";
import { OperationCenterMock } from "@/components/landing/operation-center-mock";
import { CompatibilityStrip } from "@/components/landing/compatibility-strip";
import { HowItWorks } from "@/components/landing/how-it-works";
import { AudienceSection } from "@/components/landing/audience-section";
import { SecurityBlock } from "@/components/landing/security-block";
import { ComparisonBlock } from "@/components/landing/comparison-block";
import { FaqSection } from "@/components/landing/faq-section";

export const metadata = {
  title: "Plataforma de Monitoramento",
  description:
    "Monitore as câmeras que você já tem com IA: a plataforma filtra o movimento, guarda a imagem do evento e leva tudo para uma central de operação, com classificação, escalada para incidente e histórico de quem fez o quê.",
  openGraph: {
    images: [{ url: "/og-image.png" }],
    title: "Plataforma de Monitoramento",
    description:
      "Monitore as câmeras que você já tem com IA: a plataforma filtra o movimento, guarda a imagem do evento e leva tudo para uma central de operação, com classificação, escalada para incidente e histórico de quem fez o quê.",
  },
};

const FEATURES = [
  {
    icon: ScanEye,
    title: "Filtro de movimento",
    body: "A plataforma só analisa quando algo se mexe. Nada de transmitir vídeo o tempo todo — o que economiza banda e processamento.",
  },
  {
    icon: Cpu,
    title: "Reconhecimento de pessoas e veículos",
    body: "Classificação de pessoas e veículos nas imagens das câmeras, rodando em servidor próprio, sem exigir placa de vídeo dedicada.",
  },
  {
    icon: LayoutGrid,
    title: "Central de operação",
    body: "Fila de eventos em tempo real: o operador vê, classifica, descarta ou escala para incidente em poucos cliques.",
  },
  {
    icon: ActivitySquare,
    title: "Incidentes com trilha de auditoria",
    body: "Histórico completo de cada evento e incidente: quem viu, quem classificou, quem descartou, quando e de qual IP.",
  },
  {
    icon: Building2,
    title: "Clientes, sites, câmeras e contratos",
    body: "Cadastro organizado de clientes, sites, câmeras e contratos — com controle de estoque de equipamentos no mesmo painel.",
  },
  {
    icon: ShieldCheck,
    title: "Acesso por perfil",
    body: "Cada cliente enxerga somente os próprios sites; operadores acessam apenas os sites liberados no perfil.",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#05080f] text-slate-100 antialiased">
      {/* Fundo de sala de controle */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[900px] bg-[radial-gradient(60rem_40rem_at_75%_-10rem,rgba(20,184,166,0.20),transparent_70%),radial-gradient(45rem_30rem_at_10%_5%,rgba(6,182,212,0.12),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]"
      />

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/5 bg-[#05080f]/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link href="/" className="flex items-center gap-2 text-[0.98rem] font-semibold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-400/15 ring-1 ring-teal-400/30">
              <ScanEye className="h-4 w-4 text-teal-300" aria-hidden />
            </span>
            Plataforma de Monitoramento
          </Link>
          <nav className="flex items-center gap-1 text-sm">
            <Link
              href="/login"
              className="rounded-md px-3 py-2.5 text-slate-300 transition-colors hover:text-white"
            >
              Entrar
            </Link>
            <Link
              href="/register"
              className="whitespace-nowrap rounded-md bg-teal-400 px-4 py-2.5 font-medium text-[#04201d] transition-colors hover:bg-teal-300"
            >
              Começar agora
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-16 pt-14 lg:grid-cols-[1.02fr_0.98fr] lg:pb-24 lg:pt-20">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-400/10 px-3 py-1 text-[13px] font-medium text-teal-200">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-300" />
            IA sobre as câmeras que você já tem
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">
            Sua central de operação com IA, sem trocar uma câmera.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            A plataforma filtra o movimento, reconhece pessoas e veículos e leva só o que importa para uma fila de
            eventos. O operador classifica, descarta ou escala para incidente — com histórico de quem fez o quê.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/register"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-teal-400 px-6 py-3 font-medium text-[#04201d] transition-colors hover:bg-teal-300"
            >
              Começar agora
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/login"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-white/15 px-6 py-3 font-medium text-slate-100 transition-colors hover:bg-white/5"
            >
              Já tenho conta
            </Link>
          </div>
          <p className="mt-5 text-sm text-slate-400">
            Funciona com as câmeras IP que você já tem. Sem trocar hardware nem gravador.
          </p>
        </div>

        <div className="relative">
          <OperationCenterMock />
        </div>
      </section>

      <CompatibilityStrip />

      {/* Recursos */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            O que a plataforma faz
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Do filtro de movimento na ponta até o incidente registrado com trilha de auditoria — sem prometer o que
            não existe.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="group rounded-xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-teal-400/30 hover:bg-white/[0.05]"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-teal-400/10 ring-1 ring-teal-400/25">
                  <Icon className="h-5 w-5 text-teal-300" aria-hidden />
                </div>
                <h3 className="text-base font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{f.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      <HowItWorks />
      <AudienceSection />
      <SecurityBlock />
      <ComparisonBlock />
      <FaqSection />

      {/* CTA final */}
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <div className="relative overflow-hidden rounded-2xl border border-teal-400/20 bg-gradient-to-b from-teal-400/[0.08] to-transparent px-6 py-14 text-center sm:px-10">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(30rem_18rem_at_50%_0%,rgba(20,184,166,0.22),transparent_70%)]"
          />
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Comece com as câmeras que já estão instaladas
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-slate-300">
            Crie sua conta, cadastre sites e câmeras e comece a operar a fila de eventos. Sem trocar hardware, sem
            fidelidade a marca de câmera.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/register"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-teal-400 px-6 py-3 font-medium text-[#04201d] transition-colors hover:bg-teal-300"
            >
              Começar agora
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/login"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-white/15 px-6 py-3 font-medium text-slate-100 transition-colors hover:bg-white/5"
            >
              Entrar
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-slate-400 sm:flex-row">
          <span>Plataforma de Monitoramento</span>
          <nav className="flex gap-5">
            <Link href="/termos" className="py-2 transition-colors hover:text-white">
              Termos
            </Link>
            <Link href="/privacidade" className="py-2 transition-colors hover:text-white">
              Privacidade
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
