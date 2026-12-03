// POST /api/service-orders/[id]/check-in — técnico chegou ao local.
// Corpo opcional: { lat?: number, lng?: number } (GPS do celular). Registra checkInAt e
// passa a O.S. para "em_atendimento".
import { prisma } from "@/lib/prisma";
import { FINAL_STATUSES, auditOrder, json, orderPublic, requireOrderAccess, sameOrigin } from "@/lib/service-order-access";

export const dynamic = "force-dynamic";

function coord(v: unknown, max: number): number | null {
  if (v == null || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) && Math.abs(n) <= max ? n : NaN;
}

export async function POST(req: Request, { params }: { params: { id: string } }) {
  if (!sameOrigin(req)) return json({ error: "Origem não permitida" }, 403);
  const a = await requireOrderAccess(params.id);
  if (!a.ok) return a.res;
  const o = a.order;

  if (FINAL_STATUSES.includes(o.status)) return json({ error: "Esta O.S. já foi encerrada" }, 409);
  if (o.checkInAt) return json({ error: "O check-in desta O.S. já foi feito" }, 409);

  const body = await req.json().catch(() => ({}));
  const lat = coord(body?.lat, 90);
  const lng = coord(body?.lng, 180);
  if (Number.isNaN(lat) || Number.isNaN(lng)) return json({ error: "Coordenadas inválidas" }, 400);

  const now = new Date();
  const r = await prisma.serviceOrder.updateMany({
    where: { id: o.id, status: o.status, checkInAt: null },
    data: { checkInAt: now, checkInLat: lat, checkInLng: lng, status: "em_atendimento" },
  });
  if (r.count === 0) return json({ error: "A O.S. foi alterada por outra pessoa. Recarregue a página." }, 409);

  await auditOrder(req, a, o.id, "check_in", { status: o.status }, { status: "em_atendimento", checkInAt: now.toISOString(), gps: lat != null && lng != null });
  const updated = await prisma.serviceOrder.findUnique({ where: { id: o.id } });
  return json({ order: orderPublic(updated!) });
}
