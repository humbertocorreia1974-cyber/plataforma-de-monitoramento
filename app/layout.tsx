import { JgnextAssistant } from "@/components/jgnext-assistant";
import { AdminDataPill } from '@/components/admin-data-pill';
import { A11yPolish } from '@/components/a11y-polish';
import CookieConsent from '@/components/cookie-consent';
import { AppNav } from "@/components/app-nav";
import type { Metadata } from "next";
import { Work_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const body = Work_Sans({ subsets: ["latin"], weight: ["400","700"], variable: "--font-sans", display: "swap" });
const display = Outfit({ subsets: ["latin"], weight: ["400","700"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL?.replace(/\/$/, "") || "https://plataforma-de-monitoramento.apps.jgnext.com"),
  title: "Plataforma de Monitoramento",
  description: "Plataforma de monitoramento de segurança eletrônica com IA: câmeras, eventos, incidentes, contratos e alertas em um só lugar.",
  openGraph: {
    title: "Plataforma de Monitoramento",
    description: "Câmeras, eventos, incidentes e contratos de segurança eletrônica em um só lugar.",
    images: [{ url: "/og-image.png" }],
    type: "website",
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

export const viewport = { width: 'device-width', initialScale: 1, maximumScale: 5 };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${body.variable} ${display.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <A11yPolish />
        <Providers><AppNav />{children}</Providers>
              <JgnextAssistant />
        <CookieConsent />
              <div className="py-3 text-center"><a href="https://www.jgnext.com" target="_blank" rel="noopener" className="inline-block rounded-full bg-black/80 px-3 py-1 text-[11px] text-white/80 hover:text-white transition-colors">Feito com JGNEXT</a></div>
        <AdminDataPill />
      </body>
    </html>
  );
}
