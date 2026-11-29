const ITEMS = ["ONVIF", "RTSP", "H.264 / H.265", "Qualquer câmera IP", "Sem trocar gravador"];

export function CompatibilityStrip() {
  return (
    <section aria-label="Compatibilidade" className="border-y border-white/10 bg-white/[0.02]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-6 text-sm text-slate-300">
        <span className="text-[13px] font-semibold uppercase tracking-wider text-teal-300">
          Compatível com
        </span>
        {ITEMS.map((item) => (
          <span key={item} className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-400/70" aria-hidden />
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
