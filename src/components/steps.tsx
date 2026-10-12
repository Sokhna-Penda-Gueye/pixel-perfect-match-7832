const STEPS = [
  { n: "01", t: "Décrivez votre idée.", d: "Ajoutez un texte, une photo ou un produit." },
  { n: "02", t: "Donnez vie à votre vision.", d: "Configurez le style et générez votre vidéo." },
  { n: "03", t: "Publiez votre création.", d: "Prévisualisez et téléchargez votre publicité." },
];

export function Steps() {
  return (
    <div className="grid gap-10 md:grid-cols-[1fr_3fr]">
      <h2 className="text-3xl font-medium tracking-tight">Comment ça marche</h2>
      <ol className="grid border-t border-border md:grid-cols-3 md:border-l md:border-t-0">
        {STEPS.map((s) => (
          <li key={s.n} className="border-b border-border py-6 md:border-b-0 md:border-r md:px-6 md:py-0">
            <span className="font-mono text-sm text-primary">{s.n}</span>
            <p className="mt-6 text-lg font-medium">{s.t}</p>
            <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
