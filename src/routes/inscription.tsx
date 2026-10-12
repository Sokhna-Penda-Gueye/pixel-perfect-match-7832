import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/auth-form";

export const Route = createFileRoute("/inscription")({
  head: () => ({
    meta: [
      { title: "S'inscrire — KREA" },
      { name: "description", content: "Créez votre compte KREA pour retrouver vos vidéos publicitaires." },
      { property: "og:title", content: "Créer un compte — KREA" },
      { property: "og:description", content: "Créez votre compte KREA pour retrouver vos vidéos publicitaires." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <AuthForm kind="signup" />,
});
