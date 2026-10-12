import { createFileRoute, Link } from "@tanstack/react-router";
import { TextPage } from "@/components/site-chrome";

export const Route = createFileRoute("/connexion")({
  head: () => ({
    meta: [
      { title: "Se connecter — KREA" },
      { name: "description", content: "Connexion à votre espace KREA." },
      { property: "og:title", content: "Se connecter — KREA" },
      { property: "og:description", content: "Connexion à votre espace KREA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <TextPage eyebrow="Compte" title="Se connecter"><p>Les comptes utilisateurs, l&apos;historique « Mes créations » et les crédits seront activés à la prochaine étape. Le studio reste accessible en mode démonstration.</p><Link to="/studio" className="btn btn-primary">Ouvrir le studio</Link></TextPage>
  ),
});
