import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Type, ImageIcon, Film, Upload, X, AlertTriangle, Info } from "lucide-react";
import { Logo } from "@/components/site-chrome";
import { AudioInput } from "@/components/audio-input";
import { requestGeneration } from "@/lib/generation";

type Search = { prompt?: string | undefined };

export const Route = createFileRoute("/studio")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    prompt: typeof s["prompt"] === "string" ? s["prompt"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Studio — KREA" },
      { name: "description", content: "Le studio KREA : décrivez, configurez et générez votre vidéo publicitaire." },
      { property: "og:title", content: "Studio de génération vidéo — KREA" },
      { property: "og:description", content: "Créez une vidéo publicitaire à partir d'un texte, d'une image ou d'une vidéo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Studio,
});

type Mode = "text" | "image" | "video";
const MODES: { id: Mode; label: string; icon: typeof Type; soon?: boolean }[] = [
  { id: "text", label: "Texte", icon: Type },
  { id: "image", label: "Photo produit", icon: ImageIcon },
  { id: "video", label: "Vidéo", icon: Film, soon: true },
];
const LIMITS = {
  image: { accept: "image/jpeg,image/png,image/webp", label: "JPG, PNG ou WebP · 10 Mo max", max: 10 },
};
const EXAMPLES = [
  "Une publicité de parfum luxueuse avec des reflets dorés.",
  "Une boisson fraîche dans un décor tropical, avec des gouttelettes sur la bouteille.",
  "Une publicité cosmétique minimaliste, avec une lumière douce et des mouvements de caméra fluides.",
];
const RATIOS = ["9:16", "16:9", "1:1"] as const;
const DURATIONS = ["5 s", "10 s"];
const STYLES = ["Cinématographique", "Publicité premium", "Naturel", "Documentaire"];
const QUALITIES = ["720p", "1080p"];

function Studio() {
  const search = Route.useSearch();
  const [mode, setMode] = useState<Mode>("text");
  const [prompt, setPrompt] = useState(search.prompt ?? "");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [ratio, setRatio] = useState<(typeof RATIOS)[number]>("9:16");
  const [duration, setDuration] = useState<string>("5 s");
  const [style, setStyle] = useState<string>("Cinématographique");
  const [quality, setQuality] = useState<string>("720p");
  const [voice, setVoice] = useState<Blob | null>(null);
  const [music, setMusic] = useState<Blob | null>(null);
  const [mix, setMix] = useState({ voice: 100, music: 40 });
  const [errors, setErrors] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  const switchMode = (m: Mode) => { setMode(m); clearFile(); setErrors([]); setSubmitted(false); };
  function clearFile() { setFile(null); setPreview(null); setFileError(null); if (inputRef.current) inputRef.current.value = ""; }
  function pickFile(f: File | undefined) {
    if (!f || mode !== "image") return;
    const lim = LIMITS.image;
    if (!lim.accept.split(",").includes(f.type)) return setFileError(`Format non pris en charge. ${lim.label}.`);
    if (f.size > lim.max * 1024 * 1024) return setFileError(`Fichier trop lourd (${(f.size / 1048576).toFixed(1)} Mo). ${lim.label}.`);
    setFileError(null); setFile(f); setPreview(URL.createObjectURL(f));
  }

  async function generate() {
    const extra = mode === "image" && !file ? ["Importez une photo de produit, ou passez en mode Texte."] : [];
    const res = await requestGeneration({ prompt, productImage: file, voiceOver: voice, music, ratio, duration, quality, style, mix });
    const e = [...extra, ...(res.status === "invalid" ? res.errors : [])];
    setErrors(e);
    setSubmitted(e.length === 0 && res.status === "unavailable");
  }

  const previewAspect = ratio === "9:16" ? "aspect-[9/16] h-[min(68vh,720px)]" : ratio === "16:9" ? "aspect-video w-full max-w-3xl" : "aspect-square h-[min(60vh,560px)] max-w-full";

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex h-14 items-center gap-4 border-b border-border px-5">
        <Logo />
        <span className="text-border-strong">/</span>
        <span className="text-sm">Studio</span>
        <span className="ml-3 border border-border-strong px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Mode démonstration</span>
        <Link to="/connexion" className="ml-auto text-sm text-muted-foreground hover:text-foreground">Se connecter</Link>
      </header>

      <div className="grid flex-1 grid-cols-1 lg:grid-cols-[440px_1fr]">
        <div className="min-w-0 border-b border-border lg:border-b-0 lg:border-r lg:overflow-y-auto lg:h-[calc(100vh-3.5rem-4.5rem)]">
          <Panel n="1" title="Source">
            <div className="grid grid-cols-3 border border-border" role="tablist">
              {MODES.map(({ id, label, icon: Icon, soon }) => (
                <button key={id} role="tab" aria-selected={mode === id} disabled={soon} onClick={() => switchMode(id)}
                  title={soon ? "Bientôt disponible" : undefined}
                  className={`flex min-w-0 items-center justify-center gap-1.5 px-1 py-2.5 text-xs sm:text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${mode === id ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"}`}>
                  <Icon size={15} className="shrink-0" /> <span className="truncate">{label}</span>{soon && <span className="hidden font-mono text-[9px] uppercase sm:inline">Bientôt</span>}
                </button>
              ))}
            </div>
            {mode === "image" && (
              <div className="mt-4">
                {file && preview ? (
                  <div className="relative border border-border">
                    <img src={preview} alt="Photo produit importée" className="max-h-56 w-full object-contain bg-surface" />
                    <div className="flex items-center justify-between gap-2 border-t border-border p-2 text-xs">
                      <span className="truncate text-muted-foreground">{file.name}</span>
                      <div className="flex gap-3">
                        <button onClick={() => inputRef.current?.click()} className="hover:text-primary">Remplacer</button>
                        <button onClick={clearFile} className="text-destructive" aria-label="Retirer la photo"><X size={14} /></button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <label onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => { e.preventDefault(); pickFile(e.dataTransfer.files[0]); }}
                    onClick={() => inputRef.current?.click()}
                    className="flex cursor-pointer flex-col items-center gap-2 border border-dashed border-border-strong px-4 py-8 text-center hover:bg-surface">
                    <Upload size={18} className="text-muted-foreground" />
                    <span className="text-sm">Déposez une photo de produit ou <span className="text-primary">parcourez</span></span>
                    <span className="text-xs text-muted-foreground">{LIMITS.image.label}</span>
                  </label>
                )}
                <input ref={inputRef} type="file" className="sr-only" accept={LIMITS.image.accept}
                  onChange={(e) => pickFile(e.target.files?.[0])} aria-label="Importer une photo de produit" />
                {fileError && <p className="mt-2 text-xs text-destructive" role="alert">{fileError}</p>}
              </div>
            )}
          </Panel>

          <Panel n="2" title="Description">
            <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={6}
              placeholder="Décrivez votre vidéo : le produit, l'ambiance, les mouvements de caméra, la lumière et le résultat souhaité…"
              className="w-full resize-y border border-input bg-surface p-3 text-sm leading-relaxed placeholder:text-muted-foreground focus:border-primary focus:outline-none" />
            <p className="mt-1 text-right font-mono text-[10px] text-muted-foreground">{prompt.length} / 1000</p>
            <p className="eyebrow mb-2 mt-3">Exemples</p>
            <div className="flex flex-col gap-1.5">
              {EXAMPLES.map((ex) => (
                <button key={ex} onClick={() => setPrompt(ex)} className="border border-border px-3 py-2 text-left text-xs text-muted-foreground hover:border-border-strong hover:text-foreground">{ex}</button>
              ))}
            </div>
          </Panel>

          <Panel n="3" title="Paramètres">
            <Field label="Format"><Seg options={[...RATIOS]} value={ratio} onChange={(v) => setRatio(v as typeof ratio)} /></Field>
            <Field label="Durée"><Seg options={DURATIONS} value={duration} onChange={setDuration} /></Field>
            <Field label="Qualité"><Seg options={QUALITIES} value={quality} onChange={setQuality} /></Field>
            <Field label="Style">
              <div className="flex flex-wrap gap-1.5">
                {STYLES.map((s) => <button key={s} className="chip" data-active={style === s} onClick={() => setStyle(s)}>{s}</button>)}
              </div>
            </Field>
            <Note>Les options affichées sont provisoires et seront alignées sur les capacités du moteur vidéo retenu.</Note>
          </Panel>

          <Panel n="4" title="Voix et audio">
            <div className="space-y-5">
              <AudioInput label="Voix off" value={voice} onChange={setVoice} allowRecord />
              <AudioInput label="Musique ou son" value={music} onChange={setMusic} />
              {(voice || music) && (
                <div className="space-y-3">
                  <p className="eyebrow">Mixage souhaité</p>
                  {voice && <Slider label="Volume voix" value={mix.voice} onChange={(v) => setMix({ ...mix, voice: v })} />}
                  {music && <Slider label="Volume musique" value={mix.music} onChange={(v) => setMix({ ...mix, music: v })} />}
                </div>
              )}
              <Note>Vos fichiers restent dans votre navigateur. Le mixage sera appliqué par le moteur vidéo une fois connecté. Voix générée par IA (dont le wolof), vidéo de référence et synchronisation automatique : bientôt, non disponibles aujourd'hui.</Note>
            </div>
          </Panel>
        </div>

        <div className="flex flex-col items-center justify-center bg-surface p-6 md:p-10">
          <div className={`relative ${previewAspect} mx-auto flex items-center justify-center border border-border bg-background`}>
            {submitted ? (
              <div className="max-w-sm p-6 text-center">
                <AlertTriangle className="mx-auto text-primary" size={22} />
                <p className="mt-4 font-medium">Aucun moteur vidéo n'est connecté</p>
                <p className="mt-2 text-sm text-muted-foreground">Votre demande est valide, mais aucune vidéo n'a été produite. La génération sera disponible dès l'intégration du moteur.</p>
                <button onClick={() => setSubmitted(false)} className="btn btn-ghost mt-5">Modifier le prompt</button>
              </div>
            ) : mode === "image" && preview ? (
              <img src={preview} alt="" className="h-full w-full object-cover opacity-60" />
            ) : (
              <div className="p-6 text-center">
                <p className="eyebrow">Aperçu · {ratio}</p>
                <p className="mt-3 text-sm text-muted-foreground">Votre vidéo apparaîtra ici.</p>
              </div>
            )}
          </div>
          <p className="mt-4 font-mono text-[11px] text-muted-foreground">{ratio} · {duration} · {quality} · {style}</p>
        </div>
      </div>

      <div className="sticky bottom-0 flex h-[4.5rem] items-center gap-4 border-t border-border bg-background px-5">
        {errors.length > 0 ? (
          <ul className="flex-1 text-xs text-destructive" role="alert">{errors.map((e) => <li key={e}>{e}</li>)}</ul>
        ) : (
          <p className="flex-1 text-xs text-muted-foreground">Coût estimé : affiché lorsque le système de crédits sera actif.</p>
        )}
        <button onClick={generate} className="btn btn-primary h-11 px-6">Générer la vidéo</button>
      </div>
    </div>
  );
}

function Panel({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section className="border-b border-border p-5">
      <h2 className="mb-4 flex items-center gap-3 text-sm font-medium">
        <span className="font-mono text-xs text-primary">0{n}</span>{title}
      </h2>
      {children}
    </section>
  );
}
function Field({ label, children }: { label: string; children: ReactNode }) {
  return <div className="mb-4"><p className="eyebrow mb-2">{label}</p>{children}</div>;
}
function Seg({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="inline-flex border border-border">
      {options.map((o) => (
        <button key={o} onClick={() => onChange(o)} aria-pressed={value === o}
          className={`px-3 py-1.5 text-xs transition-colors ${value === o ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"}`}>{o}</button>
      ))}
    </div>
  );
}
function Note({ children }: { children: ReactNode }) {
  return <p className="mt-3 flex gap-2 text-xs leading-relaxed text-muted-foreground"><Info size={13} className="mt-0.5 shrink-0" />{children}</p>;
}
function Slider({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <label className="flex items-center gap-3 text-xs text-muted-foreground">
      <span className="w-28 shrink-0">{label}</span>
      <input type="range" min={0} max={100} value={value} onChange={(e) => onChange(Number(e.target.value))} className="flex-1 accent-primary" />
      <span className="w-9 text-right font-mono">{value}%</span>
    </label>
  );
}
