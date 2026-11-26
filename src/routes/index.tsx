import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/site-chrome";
import { FilterableGallery, Lightbox, MediaTile } from "@/components/gallery";
import { SHOWCASE, type ShowcaseItem } from "@/lib/showcase";
import { Steps } from "@/components/steps";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KREA — Vidéos publicitaires générées par IA" },
      { name: "description", content: "Transformez une idée ou une photo en une vidéo publicitaire cinématographique avec KREA." },
      { property: "og:title", content: "KREA — Your ideas. Cinematic reality." },
      { property: "og:description", content: "Transformez une idée ou une photo en une vidéo publicitaire qui donne vie à votre marque." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [open, setOpen] = useState<ShowcaseItem | null>(null);
  const [a, b, c, d, e] = SHOWCASE as [ShowcaseItem, ShowcaseItem, ShowcaseItem, ShowcaseItem, ShowcaseItem];
  const { t } = useI18n();
  return (
    <PageShell>
      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-10 md:px-8 md:pt-14">
        <div className="grid gap-3 md:grid-cols-12 md:grid-rows-[repeat(6,minmax(0,1fr))] md:h-[min(86vh,860px)]">
          <div className="flex flex-col justify-between gap-8 border border-border p-6 md:col-span-5 md:row-span-4 md:p-8">
            <p className="eyebrow">KREA · AI-Powered Video Creation</p>
            <div>
              <h1 className="text-5xl font-medium leading-[0.95] tracking-tight md:text-6xl xl:text-7xl">
                Your ideas.<br /><span className="text-muted-foreground">Cinematic reality.</span>
              </h1>
              <p className="mt-6 max-w-md text-muted-foreground">
                {t("hero.sub")}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/studio" className="btn btn-primary h-12 px-6 text-base">
                  {t("nav.generate")} <ArrowRight size={18} />
                </Link>
                <a href="#galerie" className="btn btn-ghost h-12 px-6 text-base">{t("hero.explore")}</a>
              </div>
            </div>
          </div>
          <MediaTile item={a} onOpen={setOpen} eager className="aspect-[9/12] md:aspect-auto md:col-span-3 md:row-span-6" />
          <MediaTile item={b} onOpen={setOpen} eager className="aspect-video md:aspect-auto md:col-span-4 md:row-span-4" />
          <MediaTile item={c} onOpen={setOpen} className="aspect-video md:aspect-auto md:col-span-5 md:row-span-2" />
          <MediaTile item={d} onOpen={setOpen} className="aspect-[9/12] md:aspect-auto md:col-span-2 md:row-span-2" />
          <MediaTile item={e} onOpen={setOpen} className="aspect-[9/12] md:aspect-auto md:col-span-2 md:row-span-2" />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">{t("hero.disclaimer")}</p>
      </section>

      <section id="galerie" className="border-t border-border">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-medium tracking-tight md:text-4xl">{t("gallery.title")}</h2>
            <Link to="/explorer" className="text-sm text-muted-foreground hover:text-foreground">{t("gallery.all")}</Link>
          </div>
          <FilterableGallery />
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-8"><Steps /></div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-8 px-5 py-24 md:flex-row md:items-end md:justify-between md:px-8">
          <div>
            <h2 className="max-w-2xl text-4xl font-medium leading-tight tracking-tight md:text-6xl">
              {t("cta.title")}
            </h2>
            <p className="mt-4 max-w-xl text-muted-foreground">{t("cta.sub")}</p>
          </div>
          <Link to="/inscription" className="btn btn-primary h-12 px-6 text-base">{t("nav.signup")} <ArrowRight size={18} /></Link>
        </div>
      </section>
      <Lightbox item={open} onClose={() => setOpen(null)} />
    </PageShell>
  );
}
