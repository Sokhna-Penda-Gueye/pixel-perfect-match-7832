import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { CheckCircle2, Info } from "lucide-react";
import { PageShell } from "@/components/site-chrome";
import { useI18n, type TKey } from "@/lib/i18n";

type Kind = "login" | "signup" | "forgot";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Mockup auth forms: validate input but never create or check a real account. */
export function AuthForm({ kind }: { kind: Kind }) {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [errs, setErrs] = useState<Partial<Record<"email" | "pw" | "pw2", TKey>>>({});
  const [ok, setOk] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    const n: typeof errs = {};
    if (!EMAIL.test(email.trim())) n.email = "err.email";
    if (kind !== "forgot" && pw.length < 8) n.pw = "err.password";
    if (kind === "signup" && pw !== pw2) n.pw2 = "err.confirm";
    setErrs(n);
    setOk(Object.keys(n).length === 0);
  }

  const title = t(`auth.${kind}.title` as TKey);
  const input = "h-11 w-full border border-input bg-surface px-3 text-sm focus:border-primary focus:outline-none aria-[invalid=true]:border-destructive";

  return (
    <PageShell>
      <section className="mx-auto max-w-md px-5 py-16 md:py-24">
        <p className="inline-flex items-center gap-2 border border-border-strong px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          <Info size={12} /> {t("auth.mock")}
        </p>
        <h1 className="mt-6 text-4xl font-medium tracking-tight">{title}</h1>
        {kind === "forgot" && <p className="mt-3 text-sm text-muted-foreground">{t("auth.forgot.sub")}</p>}

        {ok ? (
          <div role="status" className="mt-8 border border-border p-5">
            <CheckCircle2 className="text-primary" size={20} />
            <p className="mt-3 text-sm">{t(`auth.${kind}.ok` as TKey)}</p>
            <Link to="/studio" className="btn btn-primary mt-5">{t("auth.toStudio")}</Link>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-8 space-y-4">
            <Field id="email" label={t("auth.email")} err={errs.email && t(errs.email)}>
              <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!errs.email} className={input} />
            </Field>
            {kind !== "forgot" && (
              <Field id="pw" label={t("auth.password")} err={errs.pw && t(errs.pw)}>
                <input id="pw" type="password" autoComplete={kind === "signup" ? "new-password" : "current-password"}
                  value={pw} onChange={(e) => setPw(e.target.value)} aria-invalid={!!errs.pw} className={input} />
              </Field>
            )}
            {kind === "signup" && (
              <Field id="pw2" label={t("auth.confirm")} err={errs.pw2 && t(errs.pw2)}>
                <input id="pw2" type="password" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)}
                  aria-invalid={!!errs.pw2} className={input} />
              </Field>
            )}
            {kind === "login" && (
              <Link to="/mot-de-passe-oublie" className="block text-right text-xs text-muted-foreground hover:text-foreground">{t("auth.login.forgot")}</Link>
            )}
            <button type="submit" className="btn btn-primary h-11 w-full">{t(`auth.${kind}.submit` as TKey)}</button>
          </form>
        )}

        <p className="mt-6 text-sm text-muted-foreground">
          {kind === "login" && <>{t("auth.login.noAccount")} <Link to="/inscription" className="text-foreground underline underline-offset-4">{t("nav.signup")}</Link></>}
          {kind === "signup" && <>{t("auth.signup.hasAccount")} <Link to="/connexion" className="text-foreground underline underline-offset-4">{t("nav.login")}</Link></>}
          {kind === "forgot" && <Link to="/connexion" className="text-foreground underline underline-offset-4">{t("auth.back")}</Link>}
        </p>
      </section>
    </PageShell>
  );
}

function Field({ id, label, err, children }: { id: string; label: string; err?: string | false | undefined; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow mb-2 block">{label}</label>
      {children}
      {err && <p className="mt-1.5 text-xs text-destructive" role="alert">{err}</p>}
    </div>
  );
}
