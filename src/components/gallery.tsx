import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { X, ArrowRight } from "lucide-react";
import { CATEGORIES, SHOWCASE, type ShowcaseItem } from "@/lib/showcase";
import { useI18n, type TKey } from "@/lib/i18n";

/** Muted looping video that only loads/plays while on screen; falls back to the poster image. */
function TileMedia({ item, eager }: { item: ShowcaseItem; eager: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) { v.preload = "auto"; v.play().catch(() => {}); } else v.pause();
    }, { rootMargin: "200px" });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  if (!item.video) {
    return <img src={item.src} alt={item.prompt} loading={eager ? "eager" : "lazy"} className="absolute inset-0 h-full w-full object-cover" />;
  }
  return (
    <video ref={ref} src={item.video} poster={item.src} muted loop playsInline preload={eager ? "metadata" : "none"}
      aria-label={item.prompt} className="absolute inset-0 h-full w-full object-cover" />
  );
}

export function MediaTile({ item, onOpen, className = "", eager = false }: {
  item: ShowcaseItem; onOpen: (i: ShowcaseItem) => void; className?: string; eager?: boolean;
}) {
  const { t } = useI18n();
  return (
    <button onClick={() => onOpen(item)}
      className={`media-zoom group relative block overflow-hidden bg-surface text-left ${className}`}
      aria-label={`${t("gallery.view")} ${item.title}`}>
      <TileMedia item={item} eager={eager} />
      <div className="scrim absolute inset-0 opacity-90" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
        <div>
          <p className="eyebrow">{t(`kind.${item.kind}` as TKey)} · {item.ratio}</p>
          <p className="mt-1 text-sm font-medium">{item.title}</p>
        </div>
        <span className="font-mono text-[10px] text-muted-foreground">{t("gallery.demo")}</span>
      </div>
    </button>
  );
}

export function Lightbox({ item, onClose }: { item: ShowcaseItem | null; onClose: () => void }) {
  const { t } = useI18n();
  useEffect(() => {
    if (!item) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [item, onClose]);
  if (!item) return null;
  const vertical = item.ratio === "9:16";
  const mediaCls = `w-full object-cover ${vertical ? "aspect-[9/16] max-h-[80vh]" : "aspect-video"}`;
  return (
    <div role="dialog" aria-modal="true" aria-label={item.title}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-overlay p-4 animate-in fade-in duration-200"
      onClick={onClose}>
      <button className="absolute right-5 top-5 text-muted-foreground hover:text-foreground" aria-label={t("gallery.close")}><X /></button>
      <div onClick={(e) => e.stopPropagation()}
        className={`grid w-full gap-0 border border-border bg-background ${vertical ? "max-w-4xl md:grid-cols-[minmax(0,420px)_1fr]" : "max-w-5xl"}`}>
        {item.video
          ? <video src={item.video} poster={item.src} controls autoPlay muted loop playsInline className={`${mediaCls} bg-black`} />
          : <img src={item.src} alt={item.prompt} className={mediaCls} />}
        <div className="flex flex-col gap-4 p-6">
          <p className="eyebrow">{t(`kind.${item.kind}` as TKey)} · {item.ratio} · {t("gallery.demoPreview")}</p>
          <h3 className="text-2xl font-medium">{item.title}</h3>
          <div>
            <p className="eyebrow mb-2">{t("gallery.prompt")}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{item.prompt}</p>
          </div>
          <p className="text-xs text-muted-foreground">{t("gallery.notClient")}</p>
          <Link to="/studio" search={{ prompt: item.prompt }} className="btn btn-primary mt-auto self-start">
            {t("gallery.usePrompt")} <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function FilterableGallery() {
  const { t } = useI18n();
  const [cat, setCat] = useState<string>("all");
  const [open, setOpen] = useState<ShowcaseItem | null>(null);
  const items = cat === "all" ? SHOWCASE : SHOWCASE.filter((i) => i.category === cat);
  return (
    <>
      <div className="flex flex-wrap gap-2" role="tablist">
        {CATEGORIES.map((c) => (
          <button key={c.id} role="tab" aria-selected={cat === c.id} data-active={cat === c.id}
            className="chip" onClick={() => setCat(c.id)}>{t(`cat.${c.id}` as TKey)}</button>
        ))}
      </div>
      {items.length === 0 ? (
        <div className="mt-8 border border-dashed border-border-strong p-16 text-center text-sm text-muted-foreground">
          {t("gallery.empty")}
        </div>
      ) : (
        <div className="mt-8 columns-1 gap-3 sm:columns-2 lg:columns-3 [&>*]:mb-3">
          {items.map((i) => (
            <MediaTile key={i.id} item={i} onOpen={setOpen}
              className={`w-full break-inside-avoid ${i.ratio === "9:16" ? "aspect-[9/14]" : "aspect-video"}`} />
          ))}
        </div>
      )}
      <Lightbox item={open} onClose={() => setOpen(null)} />
    </>
  );
}
