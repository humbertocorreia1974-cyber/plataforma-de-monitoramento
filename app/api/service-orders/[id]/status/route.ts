// POST /api/service-orders/[id]/status — avança o status da O.S.
// Corpo: { status: "em_rota" | "em_atendimento" | "concluida" | "cancelada", notes?: string }
// Técnico: aberta/atribuida → em_rota; em_atendimento só depois do check-in;
//          concluida exige check-in + foto depois + assinatura. Cancelar: só admin.
import { prisma } from "@/lib/prisma";
import {
  FINAL_STATUSES,
  OS_STATUSES,
  auditOrder,
  json,
  orderPublic,
  requireOrderAccess,
  sameOrigin,
} from "@/lib/service-order-access";

export const dynamic = "force-dynamic";

const NEXT: Record<string, string[]> = {
  aberta: ["em_rota", "em_atendimento"],
  atribuida: ["em_rota", "em_atendimento"],
  em_rota: ["em_atendimento"],
  em_atendimento: ["concluida"],
};

export async function POST(req: Request, { params }: { params: { id: string } }) {
  if (!sameOrigin(req)) return json({ error: "Origem não permitida" }, 403);
  const a = await requireOrderAccess(params.id);
  if (!a.ok) return a.res;

  const body = await req.json().catch(() => ({}));
  const target = String(body?.status ?? "");
  const notesRaw = body?.notes;
  if (!(OS_STATUSES as readonly string[]).includes(target)) return json({ error: "Status inválido" }, 400);
  if (notesRaw != null && (typeof notesRaw !== "string" || notesRaw.length > 2000)) {
    return json({ error: "Observações muito longas (máx. 2000 caracteres)" }, 400);
  }

  const o = a.order;
  if (FINAL_STATUSES.includes(o.status)) {
    return json({ error: "Esta O.S. já foi encerrada e não pode mudar de status" }, 409);
  }
  if (target === o.status) return json({ order: orderPublic(o) });

  if (target === "cancelada") {
    if (!a.isAdmin) return json({ error: "Somente o administrador pode cancelar uma O.S." }, 403);
  } else if (!(NEXT[o.status] ?? []).includes(target)) {
    return json({ error: `Não é possível ir de "${o.status}" para "${target}"` }, 409);
  }

  if (target === "em_atendimento" && !o.checkInAt) {
    return json({ error: "Faça o check-in no local antes de iniciar o atendimento" }, 409);
  }
  const now = new Date();
  const data: Record<string, unknown> = { status: target };
  if (target === "concluida") {
    const faltando: string[] = [];
    if (!o.checkInAt) faltando.push("check-in");
    if (!o.photoAfterUrl) faltando.push("foto depois");
    if (!o.signatureUrl) faltando.push("assinatura do cliente");
    if (faltando.length) return json({ error: `Para concluir falta: ${faltando.join(", ")}` }, 409);
    data.completedAt = now;
    data.checkOutAt = now;
  }
  if (typeof notesRaw === "string" && notesRaw.trim()) data.notes = notesRaw.trim();

  // Atualiza só se ninguém mudou o status no meio do caminho.
  const r = await prisma.serviceOrder.updateMany({ where: { id: o.id, status: o.status }, data });
  if (r.count === 0) return json({ error: "A O.S. foi alterada por outra pessoa. Recarregue a página." }, 409);

  await auditOrder(req, a, o.id, "status_change", { status: o.status }, { status: target });
  const updated = await prisma.serviceOrder.findUnique({ where: { id: o.id } });
  return json({ order: orderPublic(updated!) });
}
