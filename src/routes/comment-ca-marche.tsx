import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site-chrome";
import { Steps } from "@/components/steps";

export const Route = createFileRoute("/comment-ca-marche")({
  head: () => ({
    meta: [
      { title: "Comment ça marche — KREA" },
      { name: "description", content: "Trois étapes pour créer une vidéo publicitaire avec KREA." },
      { property: "og:title", content: "Comment ça marche — KREA" },
      { property: "og:description", content: "Trois étapes pour créer une vidéo publicitaire avec KREA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <PageShell>
      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-8">
        <Steps />
        <Link to="/studio" className="btn btn-primary mt-14">Générer une vidéo</Link>
      </section>
    </PageShell>
  ),
});
