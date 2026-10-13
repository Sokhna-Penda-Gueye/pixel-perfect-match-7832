import { useEffect, useRef, useState } from "react";
import { Mic, Square, Upload, X } from "lucide-react";

const AUDIO_ACCEPT = ["audio/mpeg", "audio/mp3", "audio/wav", "audio/x-wav", "audio/mp4", "audio/x-m4a", "audio/webm", "audio/ogg"];
const MAX_MB = 20;

/** Import (and optionally record) an audio track. Shows a player, with replace/remove. */
export function AudioInput({ label, value, onChange, allowRecord = false }: {
  label: string; value: Blob | null; onChange: (b: Blob | null) => void; allowRecord?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const recRef = useRef<MediaRecorder | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!value) { setUrl(null); return; }
    const u = URL.createObjectURL(value); setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [value]);

  useEffect(() => {
    if (!recording) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [recording]);

  useEffect(() => () => { recRef.current?.stream.getTracks().forEach((t) => t.stop()); }, []);

  function pick(f: File | undefined) {
    if (!f) return;
    if (!AUDIO_ACCEPT.includes(f.type)) return setError("Format non pris en charge. MP3, WAV, M4A, OGG ou WebM.");
    if (f.size > MAX_MB * 1048576) return setError(`Fichier trop lourd (${(f.size / 1048576).toFixed(1)} Mo). ${MAX_MB} Mo max.`);
    setError(null); onChange(f);
  }
  function clear() { onChange(null); setError(null); if (inputRef.current) inputRef.current.value = ""; }

  async function start() {
    setError(null);
    if (typeof MediaRecorder === "undefined" || !navigator.mediaDevices?.getUserMedia)
      return setError("L'enregistrement n'est pas pris en charge par ce navigateur.");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];
      rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const b = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
        onChange(Object.assign(b, { name: "Enregistrement" }));
        setRecording(false);
      };
      recRef.current = rec; rec.start(); setSeconds(0); setRecording(true);
    } catch {
      setError("Accès au micro refusé. Autorisez le micro dans votre navigateur pour enregistrer.");
    }
  }
  const stop = () => recRef.current?.state === "recording" && recRef.current.stop();
  const name = value ? ((value as File).name ?? "Audio") : "";

  return (
    <div>
      <p className="eyebrow mb-2">{label}</p>
      {value && url ? (
        <div className="border border-border">
          <audio src={url} controls className="w-full" />
          <div className="flex items-center justify-between gap-2 border-t border-border p-2 text-xs">
            <span className="truncate text-muted-foreground">{name}</span>
            <div className="flex gap-3">
              <button onClick={() => inputRef.current?.click()} className="hover:text-primary">Remplacer</button>
              <button onClick={clear} className="text-destructive" aria-label={`Retirer ${label}`}><X size={14} /></button>
            </div>
          </div>
        </div>
      ) : recording ? (
        <div className="flex items-center justify-between border border-primary px-3 py-3 text-sm">
          <span className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-destructive" />Enregistrement · {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}</span>
          <button onClick={stop} className="btn btn-ghost h-8"><Square size={13} /> Arrêter</button>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          <button onClick={() => inputRef.current?.click()} className="btn btn-ghost h-9"><Upload size={14} /> Importer</button>
          {allowRecord && <button onClick={start} className="btn btn-ghost h-9"><Mic size={14} /> Enregistrer ma voix</button>}
        </div>
      )}
      <input ref={inputRef} type="file" className="sr-only" accept={AUDIO_ACCEPT.join(",")}
        onChange={(e) => pick(e.target.files?.[0])} aria-label={`Importer ${label}`} />
      {!value && !recording && <p className="mt-1.5 text-xs text-muted-foreground">MP3, WAV, M4A · {MAX_MB} Mo max</p>}
      {error && <p className="mt-2 text-xs text-destructive" role="alert">{error}</p>}
    </div>
  );
}
