import { useI18n } from "@/lib/i18n";

const STEPS = [
  { n: "01", t: "steps.1t", d: "steps.1d" },
  { n: "02", t: "steps.2t", d: "steps.2d" },
  { n: "03", t: "steps.3t", d: "steps.3d" },
] as const;

export function Steps() {
  const { t } = useI18n();
  return (
    <div className="grid gap-10 md:grid-cols-[1fr_3fr]">
      <h2 className="text-3xl font-medium tracking-tight">{t("steps.title")}</h2>
      <ol className="grid border-t border-border md:grid-cols-3 md:border-l md:border-t-0">
        {STEPS.map((s) => (
          <li key={s.n} className="border-b border-border py-6 md:border-b-0 md:border-r md:px-6 md:py-0">
            <span className="font-mono text-sm text-primary">{s.n}</span>
            <p className="mt-6 text-lg font-medium">{t(s.t)}</p>
            <p className="mt-2 text-sm text-muted-foreground">{t(s.d)}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
