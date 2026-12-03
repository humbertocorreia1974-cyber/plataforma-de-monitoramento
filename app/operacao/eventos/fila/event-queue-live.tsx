"use client";

// Fila de eventos em tempo real da Central de Operação.
// Recebe eventos novos por SSE (/api/events/stream) e usa as rotas existentes:
// GET /api/events, POST /api/events/[id]/seen | classify | discard | escalate.
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Ban,
  Camera,
  CheckCircle2,
  Eye,
  Loader2,
  RefreshCw,
  Siren,
  Tag,
  Wifi,
  WifiOff,
  X,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Site = { id: string; name: string; clientName: string };

export type QueueEvent = {
  id: string;
  occurredAt: string;
  status: string;
  classification: string | null;
  aiLabel: string | null;
  aiConfidence: number | null;
  motionScore: number | null;
  snapshotUrl: string | null;
  siteName: string;
  clientName: string;
  cameraName: string;
  siteId?: string;
};

type Props = { sites: Site[]; initialEvents: QueueEvent[] };

const STATUS: Record<string, { label: string; tone: string }> = {
  novo: { label: "Novo", tone: "bg-amber-500/15 text-amber-300" },
  em_analise: { label: "Em análise", tone: "bg-sky-500/15 text-sky-300" },
  classificado: { label: "Classificado", tone: "bg-violet-500/15 text-violet-300" },
  descartado: { label: "Descartado", tone: "bg-white/10 text-fg-muted" },
  escalado: { label: "Escalado", tone: "bg-red-500/15 text-red-300" },
};

const CLASSES = [
  { v: "pessoa", l: "Pessoa" },
  { v: "veiculo", l: "Veículo" },
  { v: "objeto", l: "Objeto" },
  { v: "desconhecido", l: "Desconhecido" },
];
const LABEL_CLASS: Record<string, string> = Object.fromEntries(CLASSES.map((c) => [c.v, c.l]));

const SEVERITIES = [
  { v: "baixa", l: "Baixa" },
  { v: "media", l: "Média" },
  { v: "alta", l: "Alta" },
  { v: "critica", l: "Crítica" },
];

const FILTERS = [
  { v: "pendentes", l: "Pendentes", match: (s: string) => ["novo", "em_analise", "classificado"].includes(s) },
  { v: "escalado", l: "Escalados", match: (s: string) => s === "escalado" },
  { v: "descartado", l: "Descartados", match: (s: string) => s === "descartado" },
  { v: "todos", l: "Todos", match: () => true },
];

const MAX_EVENTS = 200;
const btn = "min-h-[44px]";

// Converte o formato da API (site/camera aninhados) para o formato da fila.
function normalize(e: any, sites: Site[]): QueueEvent {
  const site = sites.find((s) => s.id === (e.siteId ?? e.site?.id));
  return {
    id: e.id,
    occurredAt: typeof e.occurredAt === "string" ? e.occurredAt : new Date(e.occurredAt).toISOString(),
    status: e.status,
    classification: e.classification ?? null,
    aiLabel: e.aiLabel ?? null,
    aiConfidence: e.aiConfidence ?? null,
    motionScore: e.motionScore ?? null,
    snapshotUrl: e.snapshotUrl ?? null,
    siteName: e.site?.name ?? site?.name ?? "—",
    clientName: e.site?.client?.name ?? site?.clientName ?? "—",
    cameraName: e.camera?.name ?? "—",
    siteId: e.siteId ?? e.site?.id,
  };
}

function merge(list: QueueEvent[], incoming: QueueEvent[]) {
  const map = new Map(list.map((e) => [e.id, e]));
  for (const e of incoming) map.set(e.id, { ...map.get(e.id), ...e });
  return Array.from(map.values())
    .sort((a, b) => b.occurredAt.localeCompare(a.occurredAt))
    .slice(0, MAX_EVENTS);
}

export default function EventQueueLive({ sites, initialEvents }: Props) {
  const [events, setEvents] = useState<QueueEvent[]>(() => merge([], initialEvents));
  const [siteFilter, setSiteFilter] = useState("todos");
  const [statusFilter, setStatusFilter] = useState("pendentes");
  const [live, setLive] = useState<"conectando" | "ao_vivo" | "reconectando">("conectando");
  const [fresh, setFresh] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const q = siteFilter !== "todos" ? `?siteId=${encodeURIComponent(siteFilter)}` : "";
      const res = await fetch(`/api/events${q}`, { cache: "no-store" });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error ?? "Falha ao carregar eventos");
      setEvents((cur) => merge(cur, (j.events ?? []).map((e: any) => normalize(e, sites))));
    } catch (e) {
      setLoadError(e instanceof Error ? e.message : "Falha ao carregar eventos");
    } finally {
      setLoading(false);
    }
  }, [siteFilter, sites]);

  // SSE: o servidor fecha a conexão a cada 5 min; o navegador reconecta sozinho e,
  // ao reconectar, buscamos de novo para não perder eventos do intervalo.
  useEffect(() => {
    let first = true;
    const es = new EventSource("/api/events/stream");
    es.onmessage = (msg) => {
      let data: any;
      try {
        data = JSON.parse(msg.data);
      } catch {
        return;
      }
      if (data.type === "hello") {
        setLive("ao_vivo");
        if (!first) refetch();
        first = false;
      } else if (data.type === "event" && data.event) {
        const ev = normalize(data.event, sites);
        setEvents((cur) => merge(cur, [ev]));
        setFresh((s) => new Set(s).add(ev.id));
      } else if (data.type === "ping") {
        setLive("ao_vivo");
      }
    };
    es.onerror = () => setLive("reconectando");
    return () => es.close();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const update = useCallback((ev: Partial<QueueEvent> & { id: string }) => {
    setEvents((cur) => cur.map((e) => (e.id === ev.id ? { ...e, ...ev } : e)));
    setFresh((s) => {
      const n = new Set(s);
      n.delete(ev.id);
      return n;
    });
  }, []);

  const filterDef = FILTERS.find((f) => f.v === statusFilter) ?? FILTERS[0];
  const visible = useMemo(
    () =>
      events.filter(
        (e) =>
          filterDef.match(e.status) &&
          (siteFilter === "todos" || e.siteId === siteFilter || (!e.siteId && sites.find((s) => s.id === siteFilter)?.name === e.siteName))
      ),
    [events, filterDef, siteFilter, sites]
  );
  const pendentes = events.filter((e) => FILTERS[0].match(e.status)).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
            live === "ao_vivo" ? "bg-emerald-500/15 text-emerald-300" : "bg-amber-500/15 text-amber-300"
          }`}
          role="status"
        >
          {live === "ao_vivo" ? <Wifi className="h-3.5 w-3.5" aria-hidden /> : <WifiOff className="h-3.5 w-3.5" aria-hidden />}
          {live === "ao_vivo" ? "Ao vivo" : live === "conectando" ? "Conectando…" : "Reconectando…"}
        </span>
        <span className="text-sm text-fg-muted">{pendentes} pendente(s)</span>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <label className="sr-only" htmlFor="fila-site">Filtrar por site</label>
          <select
            id="fila-site"
            value={siteFilter}
            onChange={(e) => setSiteFilter(e.target.value)}
            className="min-h-[44px] rounded-md border border-border bg-surface px-3 text-sm text-fg"
          >
            <option value="todos">Todos os sites</option>
            {sites.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} — {s.clientName}
              </option>
            ))}
          </select>
          <Button variant="secondary" className={btn} onClick={refetch} disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <RefreshCw className="h-4 w-4" aria-hidden />}
            Atualizar
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar por situação">
        {FILTERS.map((f) => (
          <button
            key={f.v}
            role="tab"
            aria-selected={statusFilter === f.v}
            onClick={() => setStatusFilter(f.v)}
            className={`min-h-[44px] rounded-md px-4 text-sm font-medium transition-colors ${
              statusFilter === f.v ? "bg-brand text-brand-fg" : "border border-border bg-surface text-fg-muted hover:text-fg"
            }`}
          >
            {f.l}
          </button>
        ))}
      </div>

      {loadError && (
        <p role="alert" className="flex items-center gap-2 rounded-md border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">
          <AlertTriangle className="h-4 w-4" aria-hidden /> {loadError}
        </p>
      )}

      {visible.length === 0 ? (
        <Card className="text-center">
          <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-400" aria-hidden />
          <p className="mt-2 font-medium text-fg">Nenhum evento aqui</p>
          <p className="text-sm text-fg-muted">Novos eventos aparecem sozinhos assim que as câmeras enviarem.</p>
        </Card>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((e) => (
            <li key={e.id}>
              <EventCard ev={e} isNew={fresh.has(e.id)} onUpdate={update} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export { EventQueueLive };

function EventCard({
  ev,
  isNew,
  onUpdate,
}: {
  ev: QueueEvent;
  isNew: boolean;
  onUpdate: (e: Partial<QueueEvent> & { id: string }) => void;
}) {
  const [mode, setMode] = useState<"idle" | "discard" | "escalate">("idle");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [title, setTitle] = useState(`Evento em ${ev.cameraName !== "—" ? ev.cameraName : ev.siteName}`);
  const [severity, setSeverity] = useState("media");
  const closed = ev.status === "descartado" || ev.status === "escalado";
  const st = STATUS[ev.status] ?? { label: ev.status, tone: "bg-white/10 text-fg-muted" };

  async function post(action: string, body: Record<string, unknown> | undefined, tag: string, msg: string) {
    setBusy(tag);
    setError(null);
    setDone(null);
    try {
      const res = await fetch(`/api/events/${ev.id}/${action}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body ?? {}),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error ?? "Não foi possível concluir a ação");
      if (j.event) {
        onUpdate({ id: ev.id, status: j.event.status, classification: j.event.classification ?? ev.classification });
      }
      setMode("idle");
      setDone(msg);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro inesperado");
    } finally {
      setBusy(null);
    }
  }

  return (
    <Card className={`flex h-full flex-col gap-3 p-4 ${isNew ? "ring-2 ring-amber-400/60" : ""}`}>
      <div className="relative aspect-video overflow-hidden rounded-md bg-black/30">
        {ev.snapshotUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={ev.snapshotUrl} alt={`Imagem da câmera ${ev.cameraName}`} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <div className="flex h-full items-center justify-center text-fg-muted/60">
            <Camera className="h-8 w-8" aria-hidden />
          </div>
        )}
        <span className={`absolute left-2 top-2 rounded-full px-2.5 py-0.5 text-xs font-medium ${st.tone}`}>{st.label}</span>
        {isNew && <span className="absolute right-2 top-2 rounded-full bg-amber-400 px-2 py-0.5 text-xs font-semibold text-black">Novo</span>}
      </div>

      <div className="text-sm">
        <p className="font-semibold text-fg">{ev.cameraName}</p>
        <p className="text-fg-muted">{ev.siteName} · {ev.clientName}</p>
        <p className="text-xs text-fg-muted">{new Date(ev.occurredAt).toLocaleString("pt-BR")}</p>
        <p className="mt-1 text-xs text-fg-muted">
          {ev.aiLabel ? `IA: ${LABEL_CLASS[ev.aiLabel] ?? ev.aiLabel}${ev.aiConfidence != null ? ` (${Math.round(ev.aiConfidence * (ev.aiConfidence <= 1 ? 100 : 1))}%)` : ""}` : "Sem leitura da IA"}
          {ev.motionScore != null && ` · movimento ${ev.motionScore.toFixed(2)}`}
        </p>
        {ev.classification && (
          <p className="mt-1 inline-flex items-center gap-1 text-xs text-violet-300">
            <Tag className="h-3.5 w-3.5" aria-hidden /> {LABEL_CLASS[ev.classification] ?? ev.classification}
          </p>
        )}
      </div>

      {error && (
        <p role="alert" className="rounded-md border border-red-500/40 bg-red-500/10 p-2 text-xs text-red-300">{error}</p>
      )}
      {done && !error && <p role="status" className="text-xs text-emerald-300">{done}</p>}

      {!closed && mode === "idle" && (
        <div className="mt-auto space-y-2">
          {ev.status === "novo" && (
            <Button variant="secondary" className={`${btn} w-full`} disabled={!!busy} onClick={() => post("seen", undefined, "seen", "Marcado como em análise.")}>
              {busy === "seen" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
              Assumir análise
            </Button>
          )}
          <div className="grid grid-cols-2 gap-2" role="group" aria-label="Classificar evento">
            {CLASSES.map((c) => (
              <Button
                key={c.v}
                variant={ev.classification === c.v ? "primary" : "secondary"}
                className={btn}
                disabled={!!busy}
                aria-pressed={ev.classification === c.v}
                onClick={() => post("classify", { classification: c.v }, "c-" + c.v, `Classificado como ${c.l}.`)}
              >
                {busy === "c-" + c.v && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                {c.l}
              </Button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="ghost" className={btn} disabled={!!busy} onClick={() => setMode("discard")}>
              <Ban className="h-4 w-4" aria-hidden /> Descartar
            </Button>
            <Button className={`${btn} bg-red-600 text-white hover:brightness-110`} disabled={!!busy} onClick={() => setMode("escalate")}>
              <Siren className="h-4 w-4" aria-hidden /> Escalar
            </Button>
          </div>
        </div>
      )}

      {!closed && mode === "discard" && (
        <form
          className="mt-auto space-y-2"
          onSubmit={(e) => {
            e.preventDefault();
            post("discard", { reason: reason.trim() }, "discard", "Evento descartado.");
          }}
        >
          <label className="block text-xs text-fg-muted">
            Motivo do descarte (fica registrado na auditoria)
            <input
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              maxLength={300}
              required
              autoFocus
              className="mt-1 block min-h-[44px] w-full rounded-md border border-border bg-surface px-3 text-sm text-fg"
              placeholder="Ex.: animal, sombra, falso positivo"
            />
          </label>
          <div className="grid grid-cols-2 gap-2">
            <Button type="submit" className={btn} disabled={!!busy || reason.trim().length < 3}>
              {busy === "discard" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Ban className="h-4 w-4" aria-hidden />}
              Confirmar descarte
            </Button>
            <Button type="button" variant="secondary" className={btn} onClick={() => setMode("idle")}>
              <X className="h-4 w-4" aria-hidden /> Voltar
            </Button>
          </div>
        </form>
      )}

      {!closed && mode === "escalate" && (
        <form
          className="mt-auto space-y-2"
          onSubmit={(e) => {
            e.preventDefault();
            post("escalate", { title: title.trim(), severity }, "escalate", "Incidente aberto e equipe avisada.");
          }}
        >
          <label className="block text-xs text-fg-muted">
            Título do incidente
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={160}
              required
              className="mt-1 block min-h-[44px] w-full rounded-md border border-border bg-surface px-3 text-sm text-fg"
            />
          </label>
          <fieldset>
            <legend className="text-xs text-fg-muted">Severidade</legend>
            <div className="mt-1 grid grid-cols-4 gap-1">
              {SEVERITIES.map((s) => (
                <button
                  key={s.v}
                  type="button"
                  aria-pressed={severity === s.v}
                  onClick={() => setSeverity(s.v)}
                  className={`min-h-[44px] rounded-md text-xs font-medium ${
                    severity === s.v ? "bg-red-600 text-white" : "border border-border bg-surface text-fg-muted"
                  }`}
                >
                  {s.l}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="grid grid-cols-2 gap-2">
            <Button type="submit" className={`${btn} bg-red-600 text-white`} disabled={!!busy || title.trim().length < 3}>
              {busy === "escalate" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Siren className="h-4 w-4" aria-hidden />}
              Confirmar escalada
            </Button>
            <Button type="button" variant="secondary" className={btn} onClick={() => setMode("idle")}>
              <X className="h-4 w-4" aria-hidden /> Voltar
            </Button>
          </div>
        </form>
      )}
    </Card>
  );
}
