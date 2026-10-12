import perfume from "@/assets/perfume.jpg";
import drink from "@/assets/drink.jpg";
import cosmetic from "@/assets/cosmetic.jpg";
import fashion from "@/assets/fashion.jpg";
import food from "@/assets/food.jpg";
import tech from "@/assets/tech.jpg";

export type Category = "produit" | "beaute" | "mode" | "gastronomie" | "tech" | "services";

export const CATEGORIES: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "Tout" },
  { id: "produit", label: "Publicité produit" },
  { id: "beaute", label: "Beauté et cosmétique" },
  { id: "mode", label: "Mode et accessoires" },
  { id: "gastronomie", label: "Gastronomie" },
  { id: "tech", label: "Technologie" },
  { id: "services", label: "Entreprises et services" },
];

export type ShowcaseItem = {
  id: string;
  title: string;
  category: Category;
  kind: string;
  src: string;
  ratio: "9:16" | "16:9";
  prompt: string;
  /** Optional demo video URL (e.g. "/videos/parfum.mp4"). When absent, the still image `src` is shown. */
  video?: string;
};

export const SHOWCASE: ShowcaseItem[] = [
  { id: "parfum", title: "Ambre noir", category: "beaute", kind: "Parfum", src: perfume, ratio: "9:16",
    prompt: "Flacon de parfum sur roche volcanique, reflets dorés, travelling lent vers l'avant, lumière rasante." },
  { id: "boisson", title: "Bissap frais", category: "produit", kind: "Boisson", src: drink, ratio: "16:9",
    prompt: "Bouteille de jus d'hibiscus couverte de gouttelettes, feuillage tropical, rayons de lumière à travers la brume." },
  { id: "mode", title: "Nuit urbaine", category: "mode", kind: "Mode", src: fashion, ratio: "16:9",
    prompt: "Mannequin en manteau long marchant de nuit, pavés mouillés, reflets de phares, caméra en suivi latéral." },
  { id: "cosmetique", title: "Pierre & sel", category: "beaute", kind: "Cosmétique", src: cosmetic, ratio: "9:16",
    prompt: "Pot de soin minimaliste sur travertin, lumière douce de fin d'après-midi, ombres longues, plan fixe." },
  { id: "restaurant", title: "Le dressage", category: "gastronomie", kind: "Restaurant", src: food, ratio: "9:16",
    prompt: "Chef dressant un thiéboudiène, vapeur sous lampe chaude, gros plan sur les mains, faible profondeur de champ." },
  { id: "tech", title: "Silence", category: "tech", kind: "Technologie", src: tech, ratio: "16:9",
    prompt: "Boîtier d'écouteurs en lévitation au-dessus d'une surface graphite, liseré lumineux, rotation lente." },
];
