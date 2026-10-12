import { createFileRoute } from "@tanstack/react-router";
import { TextPage } from "@/components/site-chrome";

export const Route = createFileRoute("/confidentialite")({
  head: () => ({
    meta: [
      { title: "Confidentialité — KREA" },
      { name: "description", content: "Politique de confidentialité de KREA." },
      { property: "og:title", content: "Confidentialité — KREA" },
      { property: "og:description", content: "Politique de confidentialité de KREA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <TextPage eyebrow="Légal" title="Politique de confidentialité"><p>Document en cours de rédaction. Vos fichiers importés dans le studio de démonstration restent dans votre navigateur et ne sont envoyés nulle part.</p></TextPage>
  ),
});
