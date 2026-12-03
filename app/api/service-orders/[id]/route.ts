// GET /api/service-orders/[id] — estado atual da O.S. para o técnico atribuído (ou admin).
import { json, orderPublic, requireOrderAccess } from "@/lib/service-order-access";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const a = await requireOrderAccess(params.id);
  if (!a.ok) return a.res;
  return json({ order: orderPublic(a.order) });
}
