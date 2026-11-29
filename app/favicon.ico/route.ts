export const dynamic = "force-static";

// /favicon.ico respondia 404 em toda página; aponta para o ícone da marca (app/icon.tsx).
export function GET(request: Request) {
  return Response.redirect(new URL("/icon", request.url), 308);
}
