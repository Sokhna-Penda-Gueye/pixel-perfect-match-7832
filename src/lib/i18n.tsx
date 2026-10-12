import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "fr" | "en";
const KEY = "krea.lang";

const fr = {
  "nav.explore": "Explorer",
  "nav.how": "Comment ça marche",
  "nav.pricing": "Tarifs",
  "nav.login": "Se connecter",
  "nav.signup": "S'inscrire",
  "nav.generate": "Générer une vidéo",
  "nav.menu": "Menu",
  "footer.tagline": "Création vidéo propulsée par l'IA.",
  "footer.product": "Produit",
  "footer.legal": "Légal",
  "footer.terms": "Conditions d'utilisation",
  "footer.privacy": "Confidentialité",
  "footer.contact": "Contact",
  "footer.note": "Les visuels présentés sont des aperçus de démonstration.",
  "hero.sub": "Transformez une idée ou une photo en une vidéo publicitaire qui donne vie à votre marque.",
  "hero.explore": "Explorer les créations",
  "hero.disclaimer": "Visuels d'illustration pour la démonstration — aucune création client, non générés par KREA.",
  "gallery.title": "Made with imagination.",
  "gallery.all": "Tout explorer →",
  "gallery.empty": "Aucun exemple dans cette catégorie pour le moment.",
  "gallery.demo": "DÉMO",
  "gallery.view": "Voir",
  "gallery.demoPreview": "Aperçu de démonstration",
  "gallery.prompt": "Prompt",
  "gallery.notClient": "Contenu d'illustration — ce n'est pas une création client ni une génération KREA.",
  "gallery.usePrompt": "Utiliser ce prompt",
  "gallery.close": "Fermer",
  "cat.all": "Tout",
  "cat.produit": "Publicité produit",
  "cat.beaute": "Beauté et cosmétique",
  "cat.mode": "Mode et accessoires",
  "cat.gastronomie": "Gastronomie",
  "cat.tech": "Technologie",
  "cat.services": "Entreprises et services",
  "kind.Parfum": "Parfum", "kind.Boisson": "Boisson", "kind.Mode": "Mode",
  "kind.Cosmétique": "Cosmétique", "kind.Restaurant": "Restaurant", "kind.Technologie": "Technologie",
  "steps.title": "Comment ça marche",
  "steps.1t": "Décrivez votre idée.", "steps.1d": "Ajoutez un texte, une photo ou un produit.",
  "steps.2t": "Donnez vie à votre vision.", "steps.2d": "Configurez le style et générez votre vidéo.",
  "steps.3t": "Publiez votre création.", "steps.3d": "Prévisualisez et téléchargez votre publicité.",
  "cta.title": "Votre prochaine publicité commence ici.",
  "cta.sub": "Créez un compte pour retrouver vos créations plus tard.",
  "auth.mock": "Maquette — aucun compte n'est encore enregistré",
  "auth.email": "Adresse e-mail",
  "auth.password": "Mot de passe",
  "auth.confirm": "Confirmer le mot de passe",
  "auth.login.title": "Se connecter",
  "auth.login.submit": "Se connecter",
  "auth.login.forgot": "Mot de passe oublié ?",
  "auth.login.noAccount": "Pas encore de compte ?",
  "auth.login.ok": "Formulaire valide. En maquette, aucune connexion n'a lieu : vous seriez redirigé vers le studio.",
  "auth.signup.title": "Créer un compte",
  "auth.signup.submit": "S'inscrire",
  "auth.signup.hasAccount": "Déjà un compte ?",
  "auth.signup.ok": "Formulaire valide. En maquette, aucun compte n'a été créé.",
  "auth.forgot.title": "Mot de passe oublié",
  "auth.forgot.sub": "Indiquez votre e-mail pour recevoir un lien de réinitialisation.",
  "auth.forgot.submit": "Envoyer le lien",
  "auth.forgot.ok": "Formulaire valide. En maquette, aucun e-mail n'est envoyé.",
  "auth.back": "Retour à la connexion",
  "auth.toStudio": "Ouvrir le studio",
  "err.email": "Saisissez une adresse e-mail valide.",
  "err.password": "Le mot de passe doit contenir au moins 8 caractères.",
  "err.confirm": "Les deux mots de passe ne correspondent pas.",
  "studio.demo": "Mode démonstration",
  "studio.source": "Source", "studio.description": "Description", "studio.settings": "Paramètres", "studio.audio": "Voix et audio",
  "studio.mode.text": "Texte", "studio.mode.image": "Image", "studio.mode.video": "Vidéo",
  "studio.limit.image": "JPG, PNG ou WebP · 10 Mo max", "studio.limit.video": "MP4 ou MOV · 50 Mo max",
  "studio.drop.image": "Déposez une photo de produit ou", "studio.drop.video": "Déposez une vidéo de référence ou", "studio.browse": "parcourez",
  "studio.replace": "Remplacer", "studio.remove": "Supprimer", "studio.upload": "Importer un fichier",
  "studio.badFormat": "Format non pris en charge.", "studio.tooBig": "Fichier trop lourd",
  "studio.videoNote": "La vidéo de référence dépendra du moteur connecté. Elle n'est pas encore exploitée.",
  "studio.placeholder": "Décrivez votre vidéo : le produit, l'ambiance, les mouvements de caméra, la lumière et le résultat souhaité…",
  "studio.examples": "Exemples",
  "studio.ex1": "Une publicité de parfum luxueuse avec des reflets dorés.",
  "studio.ex2": "Une boisson fraîche dans un décor tropical, avec des gouttelettes sur la bouteille.",
  "studio.ex3": "Une publicité cosmétique minimaliste, avec une lumière douce et des mouvements de caméra fluides.",
  "studio.format": "Format", "studio.duration": "Durée", "studio.quality": "Qualité", "studio.style": "Style",
  "style.cine": "Cinématographique", "style.premium": "Publicité premium", "style.natural": "Naturel", "style.doc": "Documentaire",
  "studio.optionsNote": "Les options affichées sont provisoires et seront alignées sur les capacités du moteur vidéo retenu.",
  "audio.none": "Aucun", "audio.voice": "Narration", "audio.file": "Fichier audio",
  "studio.voicePh": "Texte de la narration…", "studio.lang": "Langue",
  "lang.fr": "Français", "lang.en": "Anglais", "lang.wo": "Wolof",
  "studio.voiceWo": "Aucune voix n'est encore connectée. La voix wolof est une priorité ; elle sera activée après intégration et tests d'un moteur adapté.",
  "studio.voiceOther": "Aucune voix n'est encore connectée. Les voix seront proposées une fois le moteur de synthèse intégré.",
  "studio.audioLimit": "MP3 ou WAV · 20 Mo max",
  "studio.noEngine": "Aucun moteur vidéo n'est connecté",
  "studio.noEngineD": "Votre demande est valide, mais aucune vidéo n'a été produite. La génération sera disponible dès l'intégration du moteur.",
  "studio.edit": "Modifier le prompt",
  "studio.preview": "Aperçu", "studio.willAppear": "Votre vidéo apparaîtra ici.",
  "studio.cost": "Coût estimé : affiché lorsque le système de crédits sera actif.",
  "studio.generate": "Générer la vidéo",
  "studio.errPrompt": "Décrivez votre vidéo en quelques mots (10 caractères minimum).",
  "studio.errImage": "Importez une image de référence.", "studio.errVideo": "Importez une vidéo de référence.",
  "studio.errVoice": "Saisissez le texte de la narration.",
};
type Key = keyof typeof fr;

const en: Record<Key, string> = {
  "nav.explore": "Explore", "nav.how": "How it works", "nav.pricing": "Pricing",
  "nav.login": "Log in", "nav.signup": "Sign up", "nav.generate": "Generate a video", "nav.menu": "Menu",
  "footer.tagline": "AI-powered video creation.", "footer.product": "Product", "footer.legal": "Legal",
  "footer.terms": "Terms of use", "footer.privacy": "Privacy", "footer.contact": "Contact",
  "footer.note": "Visuals shown are demo previews.",
  "hero.sub": "Turn an idea or a photo into an ad video that brings your brand to life.",
  "hero.explore": "Explore creations",
  "hero.disclaimer": "Illustrative demo visuals — no client work, not generated by KREA.",
  "gallery.title": "Made with imagination.", "gallery.all": "Explore all →",
  "gallery.empty": "No examples in this category yet.", "gallery.demo": "DEMO", "gallery.view": "View",
  "gallery.demoPreview": "Demo preview", "gallery.prompt": "Prompt",
  "gallery.notClient": "Illustrative content — not client work and not a KREA generation.",
  "gallery.usePrompt": "Use this prompt", "gallery.close": "Close",
  "cat.all": "All", "cat.produit": "Product ads", "cat.beaute": "Beauty & cosmetics", "cat.mode": "Fashion & accessories",
  "cat.gastronomie": "Food", "cat.tech": "Technology", "cat.services": "Business & services",
  "kind.Parfum": "Perfume", "kind.Boisson": "Drink", "kind.Mode": "Fashion",
  "kind.Cosmétique": "Cosmetics", "kind.Restaurant": "Restaurant", "kind.Technologie": "Technology",
  "steps.title": "How it works",
  "steps.1t": "Describe your idea.", "steps.1d": "Add text, a photo or a product.",
  "steps.2t": "Bring your vision to life.", "steps.2d": "Pick a style and generate your video.",
  "steps.3t": "Publish your creation.", "steps.3d": "Preview and download your ad.",
  "cta.title": "Your next ad starts here.", "cta.sub": "Create an account to find your creations later.",
  "auth.mock": "Mockup — no account is saved yet",
  "auth.email": "Email address", "auth.password": "Password", "auth.confirm": "Confirm password",
  "auth.login.title": "Log in", "auth.login.submit": "Log in", "auth.login.forgot": "Forgot password?",
  "auth.login.noAccount": "No account yet?",
  "auth.login.ok": "Form is valid. In this mockup no login happens: you would be sent to the studio.",
  "auth.signup.title": "Create an account", "auth.signup.submit": "Sign up", "auth.signup.hasAccount": "Already have an account?",
  "auth.signup.ok": "Form is valid. In this mockup no account was created.",
  "auth.forgot.title": "Forgot password", "auth.forgot.sub": "Enter your email to receive a reset link.",
  "auth.forgot.submit": "Send link", "auth.forgot.ok": "Form is valid. In this mockup no email is sent.",
  "auth.back": "Back to log in", "auth.toStudio": "Open the studio",
  "err.email": "Enter a valid email address.", "err.password": "Password must be at least 8 characters.",
  "err.confirm": "The two passwords don't match.",
  "studio.demo": "Demo mode",
  "studio.source": "Source", "studio.description": "Description", "studio.settings": "Settings", "studio.audio": "Voice & audio",
  "studio.mode.text": "Text", "studio.mode.image": "Image", "studio.mode.video": "Video",
  "studio.limit.image": "JPG, PNG or WebP · 10 MB max", "studio.limit.video": "MP4 or MOV · 50 MB max",
  "studio.drop.image": "Drop a product photo or", "studio.drop.video": "Drop a reference video or", "studio.browse": "browse",
  "studio.replace": "Replace", "studio.remove": "Remove", "studio.upload": "Upload a file",
  "studio.badFormat": "Unsupported format.", "studio.tooBig": "File too large",
  "studio.videoNote": "Reference video support depends on the connected engine. It isn't used yet.",
  "studio.placeholder": "Describe your video: the product, the mood, camera moves, lighting and the result you want…",
  "studio.examples": "Examples",
  "studio.ex1": "A luxurious perfume ad with golden reflections.",
  "studio.ex2": "A fresh drink in a tropical setting, with droplets on the bottle.",
  "studio.ex3": "A minimalist cosmetics ad with soft light and smooth camera moves.",
  "studio.format": "Format", "studio.duration": "Duration", "studio.quality": "Quality", "studio.style": "Style",
  "style.cine": "Cinematic", "style.premium": "Premium ad", "style.natural": "Natural", "style.doc": "Documentary",
  "studio.optionsNote": "These options are provisional and will match the chosen video engine's capabilities.",
  "audio.none": "None", "audio.voice": "Voice-over", "audio.file": "Audio file",
  "studio.voicePh": "Voice-over text…", "studio.lang": "Language",
  "lang.fr": "French", "lang.en": "English", "lang.wo": "Wolof",
  "studio.voiceWo": "No voice is connected yet. Wolof voice is a priority; it will be enabled once a suitable engine is integrated and tested.",
  "studio.voiceOther": "No voice is connected yet. Voices will be offered once the speech engine is integrated.",
  "studio.audioLimit": "MP3 or WAV · 20 MB max",
  "studio.noEngine": "No video engine is connected",
  "studio.noEngineD": "Your request is valid, but no video was produced. Generation will be available once the engine is integrated.",
  "studio.edit": "Edit prompt", "studio.preview": "Preview", "studio.willAppear": "Your video will appear here.",
  "studio.cost": "Estimated cost: shown once the credit system is live.",
  "studio.generate": "Generate video",
  "studio.errPrompt": "Describe your video in a few words (10 characters minimum).",
  "studio.errImage": "Upload a reference image.", "studio.errVideo": "Upload a reference video.",
  "studio.errVoice": "Enter the voice-over text.",
};

const DICTS: Record<Lang, Record<Key, string>> = { fr, en };
export type TKey = Key;

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string }>({
  lang: "fr", setLang: () => {}, t: (k) => fr[k],
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");
  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved === "en" || saved === "fr") setLangState(saved);
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = useCallback((l: Lang) => { setLangState(l); try { localStorage.setItem(KEY, l); } catch { /* ignore */ } }, []);
  const t = useCallback((k: Key) => DICTS[lang][k] ?? fr[k], [lang]);
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);

export function LangSwitch() {
  const { lang, setLang } = useI18n();
  return (
    <div className="flex items-center gap-1 font-mono text-[11px]" aria-label="Langue / Language">
      {(["fr", "en"] as const).map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 && <span className="text-border-strong">|</span>}
          <button onClick={() => setLang(l)} aria-pressed={lang === l}
            className={lang === l ? "text-foreground" : "text-muted-foreground hover:text-foreground"}>{l.toUpperCase()}</button>
        </span>
      ))}
    </div>
  );
}
