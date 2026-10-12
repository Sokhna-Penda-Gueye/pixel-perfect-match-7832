import { createFileRoute } from "@tanstack/react-router";
import { TextPage } from "@/components/site-chrome";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — KREA" },
      { name: "description", content: "Contacter l’équipe KREA." },
      { property: "og:title", content: "Contact — KREA" },
      { property: "og:description", content: "Contacter l’équipe KREA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <TextPage eyebrow="Contact" title="Parlons de votre projet."><p>Adresse de contact à venir.</p></TextPage>
  ),
});
