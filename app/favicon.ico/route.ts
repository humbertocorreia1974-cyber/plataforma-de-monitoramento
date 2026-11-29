export const dynamic = "force-static";

// /favicon.ico respondia 404 em toda página; redireciona (caminho relativo — atrás do proxy request.url vira localhost) para o ícone da marca.
export function GET() {
  return new Response(null, { status: 308, headers: { Location: "/icon" } });
}
