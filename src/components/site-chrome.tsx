import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

export function Logo() {
  return (
    <Link to="/" className="font-semibold tracking-[0.28em] text-sm" aria-label="KREA, accueil">
      KREA
    </Link>
  );
}

const links = [
  { to: "/explorer", label: "Explorer" },
  { to: "/comment-ca-marche", label: "Comment ça marche" },
  { to: "/tarifs", label: "Tarifs" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-8 px-5 md:px-8">
        <Logo />
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="text-sm text-muted-foreground hover:text-foreground"
              activeProps={{ className: "text-foreground" }}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto hidden items-center gap-2 md:flex">
          <Link to="/connexion" className="btn h-9 text-muted-foreground hover:text-foreground">Se connecter</Link>
          <Link to="/studio" className="btn btn-primary h-9">Générer une vidéo</Link>
        </div>
        <button className="ml-auto md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="border-t border-border px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="py-1 text-base">{l.label}</Link>
            ))}
            <Link to="/connexion" onClick={() => setOpen(false)} className="py-1 text-base text-muted-foreground">Se connecter</Link>
            <Link to="/studio" onClick={() => setOpen(false)} className="btn btn-primary mt-2">Générer une vidéo <ArrowRight size={16} /></Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-12 md:grid-cols-[2fr_1fr_1fr] md:px-8">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-muted-foreground">AI-Powered Video Creation.<br />Your ideas. Cinematic reality.</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <span className="eyebrow mb-1">Produit</span>
          <Link to="/studio" className="text-muted-foreground hover:text-foreground">Studio</Link>
          <Link to="/explorer" className="text-muted-foreground hover:text-foreground">Explorer</Link>
          <Link to="/tarifs" className="text-muted-foreground hover:text-foreground">Tarifs</Link>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <span className="eyebrow mb-1">Légal</span>
          <Link to="/conditions" className="text-muted-foreground hover:text-foreground">Conditions d'utilisation</Link>
          <Link to="/confidentialite" className="text-muted-foreground hover:text-foreground">Confidentialité</Link>
          <Link to="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link>
        </div>
      </div>
      <div className="mx-auto max-w-[1440px] border-t border-border px-5 py-5 text-xs text-muted-foreground md:px-8">
        © {new Date().getFullYear()} KREA. Les visuels présentés sont des aperçus de démonstration.
      </div>
    </footer>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function TextPage({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <PageShell>
      <section className="mx-auto max-w-3xl px-5 py-20 md:py-28">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 text-4xl font-medium tracking-tight md:text-5xl">{title}</h1>
        <div className="mt-8 space-y-4 text-muted-foreground leading-relaxed">{children}</div>
      </section>
    </PageShell>
  );
}
