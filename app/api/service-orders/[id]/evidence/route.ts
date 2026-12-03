// POST /api/service-orders/[id]/evidence — fotos antes/depois e assinatura do cliente.
// Corpo: { kind: "foto_antes" | "foto_depois" | "assinatura", image: dataURL|https, signatureName?: string }
// Só durante o atendimento (depois do check-in) e antes de encerrar a O.S.
import { prisma } from "@/lib/prisma";
import {
  FINAL_STATUSES,
  auditOrder,
  json,
  orderPublic,
  requireOrderAccess,
  sameOrigin,
  validImage,
} from "@/lib/service-order-access";

export const dynamic = "force-dynamic";

const FIELD = {
  foto_antes: "photoBeforeUrl",
  foto_depois: "photoAfterUrl",
  assinatura: "signatureUrl",
} as const;

export async function POST(req: Request, { params }: { params: { id: string } }) {
  if (!sameOrigin(req)) return json({ error: "Origem não permitida" }, 403);
  const a = await requireOrderAccess(params.id);
  if (!a.ok) return a.res;
  const o = a.order;

  const body = await req.json().catch(() => null);
  const kind = String(body?.kind ?? "") as keyof typeof FIELD;
  if (!(kind in FIELD)) return json({ error: "Tipo de anexo inválido" }, 400);
  if (!validImage(body?.image)) {
    return json({ error: "Imagem inválida ou grande demais (use JPG/PNG de até ~1 MB)" }, 400);
  }
  if (FINAL_STATUSES.includes(o.status)) return json({ error: "Esta O.S. já foi encerrada" }, 409);
  if (!o.checkInAt) return json({ error: "Faça o check-in antes de anexar fotos ou assinatura" }, 409);

  const data: Record<string, unknown> = { [FIELD[kind]]: body.image };
  if (kind === "assinatura") {
    const name = String(body?.signatureName ?? "").trim();
    if (name.length < 2 || name.length > 120) return json({ error: "Informe o nome de quem assinou" }, 400);
    data.signatureName = name;
  }

  const r = await prisma.serviceOrder.updateMany({ where: { id: o.id, status: o.status }, data });
  if (r.count === 0) return json({ error: "A O.S. foi alterada por outra pessoa. Recarregue a página." }, 409);

  await auditOrder(req, a, o.id, "evidence_" + kind, { had: !!o[FIELD[kind]] }, { has: true, ...(data.signatureName ? { signatureName: data.signatureName } : {}) });
  const updated = await prisma.serviceOrder.findUnique({ where: { id: o.id } });
  return json({ order: orderPublic(updated!) });
}
