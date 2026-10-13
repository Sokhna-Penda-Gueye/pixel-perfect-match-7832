/**
 * Generation service — isolated from the UI so a real video engine can be plugged in later
 * (via a server function; never expose engine keys in the browser).
 * No engine is connected: requests are validated, then reported as unavailable. No fake result.
 */
export type GenerationRequest = {
  prompt: string;
  productImage: File | null;
  voiceOver: Blob | null;
  music: Blob | null;
  ratio: string;
  duration: string;
  quality: string;
  style: string;
  mix: { voice: number; music: number };
};

export type GenerationResult =
  | { status: "invalid"; errors: string[] }
  | { status: "unavailable"; reason: string };

export function validateRequest(r: GenerationRequest): string[] {
  const e: string[] = [];
  if (r.prompt.trim().length < 10) e.push("Décrivez votre vidéo en quelques mots (10 caractères minimum).");
  if (r.prompt.length > 1000) e.push("La description dépasse 1000 caractères.");
  return e;
}

export async function requestGeneration(r: GenerationRequest): Promise<GenerationResult> {
  const errors = validateRequest(r);
  if (errors.length) return { status: "invalid", errors };
  return { status: "unavailable", reason: "Aucun moteur vidéo n'est connecté pour le moment." };
}
