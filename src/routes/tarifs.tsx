import { createFileRoute, Link } from "@tanstack/react-router";
import { TextPage } from "@/components/site-chrome";

export const Route = createFileRoute("/tarifs")({
  head: () => ({
    meta: [
      { title: "Tarifs — KREA" },
      { name: "description", content: "Les offres KREA seront annoncées prochainement." },
      { property: "og:title", content: "Tarifs — KREA" },
      { property: "og:description", content: "Les offres KREA seront annoncées prochainement." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <TextPage eyebrow="Tarifs" title="Les offres arrivent bientôt."><p>KREA proposera une offre gratuite limitée, des abonnements mensuels et annuels, ainsi que des crédits de génération. Aucun tarif n&apos;est encore fixé et aucun paiement n&apos;est actif.</p><Link to="/studio" className="btn btn-primary">Essayer le studio</Link></TextPage>
  ),
});
