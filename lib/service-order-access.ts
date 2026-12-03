// Acesso às Ordens de Serviço pelo técnico em campo.
// Regra: só o técnico ATRIBUÍDO à O.S. (ou um admin) pode ler/alterar. Outro técnico → 403.
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { audit } from "@/lib/rbac";

export const OS_STATUSES = [
  "aberta",
  "atribuida",
  "em_rota",
  "em_atendimento",
  "concluida",
  "cancelada",
] as const;
export type OsStatus = (typeof OS_STATUSES)[number];

export const FINAL_STATUSES: string[] = ["concluida", "cancelada"];

export function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

// Bloqueia POST vindo de outro site (CSRF): se o navegador mandou Origin, ele precisa ser o próprio app.
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    return !!host && new URL(origin).host === host;
  } catch {
    return false;
  }
}

export type OsAccess =
  | { ok: true; userId: string; role: string; isAdmin: boolean; order: NonNullable<Awaited<ReturnType<typeof loadOrder>>> }
  | { ok: false; res: Response };

function loadOrder(id: string) {
  return prisma.serviceOrder.findUnique({
    where: { id },
    select: {
      id: true,
      code: true,
      status: true,
      technicianId: true,
      checkInAt: true,
      checkOutAt: true,
      completedAt: true,
      photoBeforeUrl: true,
      photoAfterUrl: true,
      signatureUrl: true,
      signatureName: true,
      notes: true,
    },
  });
}

export async function requireOrderAccess(id: string): Promise<OsAccess> {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id as string | undefined;
  if (!userId) return { ok: false, res: json({ error: "Não autenticado" }, 401) };
  const role = ((session!.user as { role?: string }).role ?? "user") as string;
  if (role !== "tecnico" && role !== "admin") {
    return { ok: false, res: json({ error: "Sem permissão" }, 403) };
  }
  if (typeof id !== "string" || id.length < 5 || id.length > 64) {
    return { ok: false, res: json({ error: "O.S. não encontrada" }, 404) };
  }
  const order = await loadOrder(id);
  if (!order) return { ok: false, res: json({ error: "O.S. não encontrada" }, 404) };
  if (role !== "admin") {
    const tech = await prisma.technician.findUnique({ where: { userId }, select: { id: true, active: true } });
    if (!tech || !tech.active || order.technicianId !== tech.id) {
      return { ok: false, res: json({ error: "Esta O.S. não está atribuída a você" }, 403) };
    }
  }
  return { ok: true, userId, role, isAdmin: role === "admin", order };
}

export async function auditOrder(
  req: Request,
  a: { userId: string; role: string },
  orderId: string,
  action: string,
  before: unknown,
  after: unknown
) {
  await audit({
    actorId: a.userId,
    actorRole: a.role,
    action,
    entityType: "ServiceOrder",
    entityId: orderId,
    before,
    after,
    ip: req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null,
    userAgent: req.headers.get("user-agent"),
    serviceOrderId: orderId,
  });
}

// Foto/assinatura: aceita imagem em data URL (comprimida no celular) ou link https.
const MAX_IMAGE_CHARS = 1_500_000; // ~1,1 MB de imagem
export function validImage(v: unknown): v is string {
  if (typeof v !== "string") return false;
  if (v.startsWith("https://")) {
    if (v.length > 2048) return false;
    try {
      new URL(v);
      return true;
    } catch {
      return false;
    }
  }
  return v.length <= MAX_IMAGE_CHARS && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(v);
}

export const orderPublic = (o: {
  id: string;
  status: string;
  checkInAt: Date | null;
  completedAt: Date | null;
  photoBeforeUrl: string | null;
  photoAfterUrl: string | null;
  signatureUrl: string | null;
  signatureName?: string | null;
}) => ({
  id: o.id,
  status: o.status,
  checkInAt: o.checkInAt ? o.checkInAt.toISOString() : null,
  completedAt: o.completedAt ? o.completedAt.toISOString() : null,
  photoBeforeUrl: o.photoBeforeUrl,
  photoAfterUrl: o.photoAfterUrl,
  signatureUrl: o.signatureUrl,
  signatureName: o.signatureName ?? null,
});
