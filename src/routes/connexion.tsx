import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/auth-form";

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
  component: () => <AuthForm kind="login" />,
});
