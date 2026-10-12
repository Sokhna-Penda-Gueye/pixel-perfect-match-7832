import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { X, ArrowRight } from "lucide-react";
import { CATEGORIES, SHOWCASE, type ShowcaseItem } from "@/lib/showcase";

export function MediaTile({ item, onOpen, className = "", eager = false }: {
  item: ShowcaseItem; onOpen: (i: ShowcaseItem) => void; className?: string; eager?: boolean;
}) {
  return (
    <button onClick={() => onOpen(item)}
      className={`media-zoom group relative block overflow-hidden bg-surface text-left ${className}`}
      aria-label={`Voir ${item.title}`}>
      <img src={item.src} alt={item.prompt} loading={eager ? "eager" : "lazy"}
        className="absolute inset-0 h-full w-full object-cover" />
      <div className="scrim absolute inset-0 opacity-90" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
        <div>
          <p className="eyebrow">{item.kind} · {item.ratio}</p>
          <p className="mt-1 text-sm font-medium">{item.title}</p>
        </div>
        <span className="font-mono text-[10px] text-muted-foreground">DÉMO</span>
      </div>
    </button>
  );
}

export function Lightbox({ item, onClose }: { item: ShowcaseItem | null; onClose: () => void }) {
  useEffect(() => {
    if (!item) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [item, onClose]);
  if (!item) return null;
  const vertical = item.ratio === "9:16";
  return (
    <div role="dialog" aria-modal="true" aria-label={item.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-overlay p-4 animate-in fade-in duration-200"
      onClick={onClose}>
      <button className="absolute right-5 top-5 text-muted-foreground hover:text-foreground" aria-label="Fermer"><X /></button>
      <div onClick={(e) => e.stopPropagation()}
        className={`grid w-full gap-0 border border-border bg-background ${vertical ? "max-w-4xl md:grid-cols-[minmax(0,420px)_1fr]" : "max-w-5xl"}`}>
        <img src={item.src} alt={item.prompt}
          className={`w-full object-cover ${vertical ? "aspect-[9/16] max-h-[80vh]" : "aspect-video"}`} />
        <div className="flex flex-col gap-4 p-6">
          <p className="eyebrow">{item.kind} · {item.ratio} · Aperçu de démonstration</p>
          <h3 className="text-2xl font-medium">{item.title}</h3>
          <div>
            <p className="eyebrow mb-2">Prompt</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{item.prompt}</p>
          </div>
          <p className="text-xs text-muted-foreground">Image fixe d'illustration — ce n'est pas une création client.</p>
          <Link to="/studio" search={{ prompt: item.prompt }} className="btn btn-primary mt-auto self-start">
            Utiliser ce prompt <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function FilterableGallery() {
  const [cat, setCat] = useState<string>("all");
  const [open, setOpen] = useState<ShowcaseItem | null>(null);
  const items = cat === "all" ? SHOWCASE : SHOWCASE.filter((i) => i.category === cat);
  return (
    <>
      <div className="flex flex-wrap gap-2" role="tablist">
        {CATEGORIES.map((c) => (
          <button key={c.id} role="tab" aria-selected={cat === c.id} data-active={cat === c.id}
            className="chip" onClick={() => setCat(c.id)}>{c.label}</button>
        ))}
      </div>
      {items.length === 0 ? (
        <div className="mt-8 border border-dashed border-border-strong p-16 text-center text-sm text-muted-foreground">
          Aucun exemple dans cette catégorie pour le moment.
          <div className="mt-4"><Link to="/studio" className="btn btn-ghost">Créer le premier</Link></div>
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
