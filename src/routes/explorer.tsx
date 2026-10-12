import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site-chrome";
import { FilterableGallery } from "@/components/gallery";

export const Route = createFileRoute("/explorer")({
  head: () => ({
    meta: [
      { title: "Explorer — KREA" },
      { name: "description", content: "Explorez des exemples de vidéos publicitaires par catégorie." },
      { property: "og:title", content: "Explorer — KREA" },
      { property: "og:description", content: "Explorez des exemples de vidéos publicitaires par catégorie." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <PageShell>
      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-8">
        <p className="eyebrow">Explorer</p>
        <h1 className="mb-10 mt-3 text-4xl font-medium tracking-tight md:text-5xl">Made with imagination.</h1>
        <FilterableGallery />
      </section>
    </PageShell>
  ),
});
