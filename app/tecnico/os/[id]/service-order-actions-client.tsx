"use client";

// Ações do técnico em campo: a caminho → check-in → fotos → assinatura → concluir.
// Fala com /api/service-orders/[id]/* (só o técnico atribuído ou admin).
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Circle,
  Eraser,
  Loader2,
  MapPin,
  Navigation,
  PenLine,
  X,
} from "lucide-react";
import { Card, CardBody, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Props = {
  orderId: string;
  status: string;
  checkInAt: string | null;
  photoBeforeUrl: string | null;
  photoAfterUrl: string | null;
  signatureUrl: string | null;
};

type Order = {
  status: string;
  checkInAt: string | null;
  photoBeforeUrl: string | null;
  photoAfterUrl: string | null;
  signatureUrl: string | null;
};

const LABEL: Record<string, string> = {
  aberta: "Aberta",
  atribuida: "Atribuída",
  em_rota: "A caminho",
  em_atendimento: "Em atendimento",
  concluida: "Concluída",
  cancelada: "Cancelada",
};

const STEPS = ["atribuida", "em_rota", "em_atendimento", "concluida"];

type Pending =
  | { kind: "status"; to: string; title: string; text: string }
  | { kind: "checkin"; title: string; text: string };

const btn = "min-h-[44px] w-full sm:w-auto";

// Reduz a foto no próprio celular (máx. 1280px, JPEG) para caber no envio.
async function compressImage(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((ok, fail) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = () => fail(new Error("Não foi possível ler a imagem"));
      i.src = url;
    });
    const scale = Math.min(1, 1280 / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * scale);
    c.height = Math.round(img.height * scale);
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    let q = 0.75;
    let out = c.toDataURL("image/jpeg", q);
    while (out.length > 1_400_000 && q > 0.35) {
      q -= 0.1;
      out = c.toDataURL("image/jpeg", q);
    }
    return out;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export default function ServiceOrderActions(props: Props) {
  const router = useRouter();
  const [o, setO] = useState<Order>({
    status: props.status,
    checkInAt: props.checkInAt,
    photoBeforeUrl: props.photoBeforeUrl,
    photoAfterUrl: props.photoAfterUrl,
    signatureUrl: props.signatureUrl,
  });
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);
  const [pending, setPending] = useState<Pending | null>(null);

  const final = o.status === "concluida" || o.status === "cancelada";
  const checkedIn = !!o.checkInAt;

  const call = useCallback(
    async (path: string, body: unknown, tag: string, success: string) => {
      setBusy(tag);
      setError(null);
      setOk(null);
      try {
        const res = await fetch(`/api/service-orders/${props.orderId}${path}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body ?? {}),
        });
        const j = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(j.error ?? "Não foi possível salvar. Tente de novo.");
        if (j.order) setO(j.order);
        setOk(success);
        router.refresh();
        return true;
      } catch (e) {
        setError(e instanceof Error ? e.message : "Erro inesperado");
        return false;
      } finally {
        setBusy(null);
      }
    },
    [props.orderId, router]
  );

  const doCheckIn = async () => {
    setBusy("checkin");
    const pos = await new Promise<GeolocationPosition | null>((resolve) => {
      if (!("geolocation" in navigator)) return resolve(null);
      navigator.geolocation.getCurrentPosition(resolve, () => resolve(null), {
        enableHighAccuracy: true,
        timeout: 8000,
      });
    });
    await call(
      "/check-in",
      pos ? { lat: pos.coords.latitude, lng: pos.coords.longitude } : {},
      "checkin",
      pos ? "Check-in feito com localização." : "Check-in feito (sem GPS)."
    );
  };

  const confirm = async () => {
    const p = pending;
    setPending(null);
    if (!p) return;
    if (p.kind === "checkin") return doCheckIn();
    await call("/status", { status: p.to }, "status", `Status alterado para "${LABEL[p.to]}".`);
  };

  const missingToFinish = [
    !checkedIn && "check-in",
    !o.photoAfterUrl && "foto depois",
    !o.signatureUrl && "assinatura do cliente",
  ].filter(Boolean) as string[];

  const stepIndex = o.status === "aberta" ? 0 : STEPS.indexOf(o.status);

  return (
    <Card>
      <CardBody className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle>Atendimento em campo</CardTitle>
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              o.status === "concluida"
                ? "bg-emerald-500/15 text-emerald-400"
                : o.status === "cancelada"
                  ? "bg-red-500/15 text-red-400"
                  : "bg-brand/15 text-brand"
            }`}
          >
            {LABEL[o.status] ?? o.status}
          </span>
        </div>

        {o.status !== "cancelada" && (
          <ol className="grid grid-cols-4 gap-2" aria-label="Etapas da O.S.">
            {STEPS.map((s, i) => {
              const done = stepIndex > i || o.status === "concluida";
              const current = stepIndex === i && o.status !== "concluida";
              return (
                <li key={s} className="flex flex-col items-center gap-1 text-center">
                  {done ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden />
                  ) : (
                    <Circle className={`h-5 w-5 ${current ? "text-brand" : "text-fg-muted/50"}`} aria-hidden />
                  )}
                  <span className={`text-[11px] leading-tight ${current ? "font-semibold text-fg" : "text-fg-muted"}`}>
                    {LABEL[s]}
                  </span>
                </li>
              );
            })}
          </ol>
        )}

        {error && (
          <p role="alert" className="flex items-start gap-2 rounded-md border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {error}
          </p>
        )}
        {ok && !error && (
          <p role="status" className="flex items-start gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/10 p-3 text-sm text-emerald-300">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {ok}
          </p>
        )}

        {pending && (
          <div role="dialog" aria-modal="false" aria-labelledby="os-confirm-title" className="rounded-lg border border-brand/40 bg-brand/5 p-4">
            <p id="os-confirm-title" className="font-semibold text-fg">{pending.title}</p>
            <p className="mt-1 text-sm text-fg-muted">{pending.text}</p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <Button className={btn} onClick={confirm} disabled={!!busy}>
                <CheckCircle2 className="h-4 w-4" aria-hidden /> Confirmar
              </Button>
              <Button variant="secondary" className={btn} onClick={() => setPending(null)}>
                <X className="h-4 w-4" aria-hidden /> Voltar
              </Button>
            </div>
          </div>
        )}

        {!final && !pending && (
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            {(o.status === "aberta" || o.status === "atribuida") && (
              <Button
                className={btn}
                disabled={!!busy}
                onClick={() =>
                  setPending({
                    kind: "status",
                    to: "em_rota",
                    title: "Sair para o atendimento?",
                    text: "A central e o cliente verão que você está a caminho do local.",
                  })
                }
              >
                {busy === "status" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Navigation className="h-4 w-4" aria-hidden />}
                Estou a caminho
              </Button>
            )}
            {!checkedIn && (
              <Button
                className={btn}
                variant={o.status === "em_rota" ? "primary" : "secondary"}
                disabled={!!busy}
                onClick={() =>
                  setPending({
                    kind: "checkin",
                    title: "Fazer check-in no local?",
                    text: "Vamos registrar a hora de chegada e, se você permitir, sua localização. O atendimento começa agora.",
                  })
                }
              >
                {busy === "checkin" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <MapPin className="h-4 w-4" aria-hidden />}
                Fazer check-in
              </Button>
            )}
            {checkedIn && (
              <Button
                className={btn}
                disabled={!!busy || missingToFinish.length > 0}
                onClick={() =>
                  setPending({
                    kind: "status",
                    to: "concluida",
                    title: "Concluir esta O.S.?",
                    text: "Depois de concluída a O.S. não pode mais ser alterada. Confira as fotos e a assinatura.",
                  })
                }
              >
                {busy === "status" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <CheckCircle2 className="h-4 w-4" aria-hidden />}
                Concluir O.S.
              </Button>
            )}
          </div>
        )}

        {checkedIn && !final && missingToFinish.length > 0 && (
          <p className="text-xs text-fg-muted">Para concluir falta: {missingToFinish.join(", ")}.</p>
        )}
        {o.checkInAt && (
          <p className="text-xs text-fg-muted">Check-in: {new Date(o.checkInAt).toLocaleString("pt-BR")}</p>
        )}

        {(checkedIn || o.photoBeforeUrl || o.photoAfterUrl) && (
          <div className="grid gap-4 sm:grid-cols-2">
            <PhotoSlot
              label="Foto antes"
              url={o.photoBeforeUrl}
              editable={checkedIn && !final}
              busy={busy === "foto_antes"}
              disabled={!!busy}
              onPick={async (f) => {
                setError(null);
                try {
                  const img = await compressImage(f);
                  await call("/evidence", { kind: "foto_antes", image: img }, "foto_antes", "Foto antes salva.");
                } catch (e) {
                  setError(e instanceof Error ? e.message : "Falha ao ler a foto");
                }
              }}
            />
            <PhotoSlot
              label="Foto depois"
              url={o.photoAfterUrl}
              editable={checkedIn && !final}
              busy={busy === "foto_depois"}
              disabled={!!busy}
              onPick={async (f) => {
                setError(null);
                try {
                  const img = await compressImage(f);
                  await call("/evidence", { kind: "foto_depois", image: img }, "foto_depois", "Foto depois salva.");
                } catch (e) {
                  setError(e instanceof Error ? e.message : "Falha ao ler a foto");
                }
              }}
            />
          </div>
        )}

        {(checkedIn || o.signatureUrl) && (
          <SignatureBlock
            url={o.signatureUrl}
            editable={checkedIn && !final}
            busy={busy === "assinatura"}
            disabled={!!busy}
            onSave={(image, signatureName) =>
              call("/evidence", { kind: "assinatura", image, signatureName }, "assinatura", "Assinatura salva.")
            }
          />
        )}
      </CardBody>
    </Card>
  );
}

export { ServiceOrderActions };

function PhotoSlot(p: {
  label: string;
  url: string | null;
  editable: boolean;
  busy: boolean;
  disabled: boolean;
  onPick: (f: File) => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-fg">{p.label}</p>
      <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-md border border-border bg-black/20">
        {p.url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.url} alt={p.label} className="h-full w-full object-cover" />
        ) : (
          <Camera className="h-8 w-8 text-fg-muted/50" aria-hidden />
        )}
      </div>
      {p.editable && (
        <>
          <input
            ref={ref}
            type="file"
            accept="image/*"
            capture="environment"
            className="sr-only"
            aria-label={`Enviar ${p.label.toLowerCase()}`}
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (f) p.onPick(f);
            }}
          />
          <Button variant="secondary" className={btn} disabled={p.disabled} onClick={() => ref.current?.click()}>
            {p.busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Camera className="h-4 w-4" aria-hidden />}
            {p.url ? "Trocar foto" : "Tirar foto"}
          </Button>
        </>
      )}
    </div>
  );
}

function SignatureBlock(p: {
  url: string | null;
  editable: boolean;
  busy: boolean;
  disabled: boolean;
  onSave: (image: string, name: string) => Promise<boolean>;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [hasInk, setHasInk] = useState(false);
  const [name, setName] = useState("");
  const [open, setOpen] = useState(!p.url);

  useEffect(() => {
    const c = canvas.current;
    if (!c || !open) return;
    const ratio = window.devicePixelRatio || 1;
    c.width = c.offsetWidth * ratio;
    c.height = c.offsetHeight * ratio;
    const ctx = c.getContext("2d")!;
    ctx.scale(ratio, ratio);
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#111827";
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, c.width, c.height);
    setHasInk(false);
  }, [open]);

  const pt = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const clear = () => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.restore();
    setHasInk(false);
  };

  return (
    <div className="space-y-2">
      <p className="flex items-center gap-2 text-sm font-medium text-fg">
        <PenLine className="h-4 w-4" aria-hidden /> Assinatura do cliente
      </p>
      {p.url && !open && (
        <div className="space-y-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.url} alt="Assinatura do cliente" className="h-28 rounded-md border border-border bg-white object-contain" />
          {p.editable && (
            <Button variant="secondary" className={btn} disabled={p.disabled} onClick={() => setOpen(true)}>
              <PenLine className="h-4 w-4" aria-hidden /> Assinar de novo
            </Button>
          )}
        </div>
      )}
      {p.editable && open && (
        <div className="space-y-2">
          <canvas
            ref={canvas}
            className="h-40 w-full touch-none rounded-md border border-border bg-white"
            aria-label="Área para o cliente assinar com o dedo"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              drawing.current = true;
              const ctx = e.currentTarget.getContext("2d")!;
              const { x, y } = pt(e);
              ctx.beginPath();
              ctx.moveTo(x, y);
            }}
            onPointerMove={(e) => {
              if (!drawing.current) return;
              const ctx = e.currentTarget.getContext("2d")!;
              const { x, y } = pt(e);
              ctx.lineTo(x, y);
              ctx.stroke();
              setHasInk(true);
            }}
            onPointerUp={() => (drawing.current = false)}
            onPointerLeave={() => (drawing.current = false)}
          />
          <label className="block text-sm text-fg-muted">
            Nome de quem assinou
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={120}
              autoComplete="name"
              className="mt-1 block min-h-[44px] w-full rounded-md border border-border bg-surface px-3 text-fg"
              placeholder="Ex.: Maria Souza (síndica)"
            />
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              className={btn}
              disabled={p.disabled || !hasInk || name.trim().length < 2}
              onClick={async () => {
                const data = canvas.current?.toDataURL("image/png");
                if (data && (await p.onSave(data, name.trim()))) setOpen(false);
              }}
            >
              {p.busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <CheckCircle2 className="h-4 w-4" aria-hidden />}
              Salvar assinatura
            </Button>
            <Button variant="secondary" className={btn} onClick={clear} disabled={p.disabled}>
              <Eraser className="h-4 w-4" aria-hidden /> Limpar
            </Button>
            {p.url && (
              <Button variant="ghost" className={btn} onClick={() => setOpen(false)}>
                <X className="h-4 w-4" aria-hidden /> Cancelar
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
