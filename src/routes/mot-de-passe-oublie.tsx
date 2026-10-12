import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/auth-form";

export const Route = createFileRoute("/mot-de-passe-oublie")({
  head: () => ({
    meta: [
      { title: "Mot de passe oublié — KREA" },
      { name: "description", content: "Réinitialisez le mot de passe de votre compte KREA." },
      { property: "og:title", content: "Mot de passe oublié — KREA" },
      { property: "og:description", content: "Réinitialisez le mot de passe de votre compte KREA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <AuthForm kind="forgot" />,
});
