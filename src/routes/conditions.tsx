import { createFileRoute } from "@tanstack/react-router";
import { TextPage } from "@/components/site-chrome";

export const Route = createFileRoute("/conditions")({
  head: () => ({
    meta: [
      { title: "Conditions d’utilisation — KREA" },
      { name: "description", content: "Conditions d’utilisation de KREA." },
      { property: "og:title", content: "Conditions d’utilisation — KREA" },
      { property: "og:description", content: "Conditions d’utilisation de KREA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <TextPage eyebrow="Légal" title="Conditions d’utilisation"><p>Document en cours de rédaction. Il sera publié avant l&apos;ouverture des comptes.</p></TextPage>
  ),
});
