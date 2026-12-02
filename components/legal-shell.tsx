import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";

const LEGAL_LINKS = [
  { label: "TERMS & CONDITIONS", href: "/terms" },
  { label: "PRIVACY POLICY", href: "/privacy" },
  { label: "CONTACT", href: "/contact" },
] as const;

export function LegalShell({
  title,
  summary,
  updated,
  children,
}: {
  title: ReactNode;
  summary?: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <main className="site-shell min-h-screen bg-[#101112] text-[#f3f0e8] selection:bg-[#b8ee3e] selection:text-black">
      <header className="relative flex items-center justify-center px-5 py-5 md:px-10">
        <a
          href="/"
          aria-label="Back to site"
          className="absolute left-5 top-1/2 -translate-y-1/2 text-white/70 transition-colors hover:text-white md:left-10"
        >
          <ArrowLeft size={18} />
        </a>
        <a href="/" className="t-display flex items-center gap-2 text-[1.35rem]">
          BYCE<span className="h-2 w-2 rounded-full bg-white" />
        </a>
      </header>

      <article className="px-5 pb-20 pt-14 md:px-10 md:pt-20">
        <h1 className="t-display max-w-6xl text-[6.5vw] leading-[.92] md:text-[2.8vw]">{title}</h1>
        {summary ? (
          <p className="mt-8 max-w-xl text-sm leading-relaxed text-white/60 md:text-base">{summary}</p>
        ) : null}
        {updated ? (
          <p className="t-caps mt-8 tracking-[.14em] text-white/35">LAST UPDATED / {updated}</p>
        ) : null}
        <div className="mt-14 max-w-3xl">{children}</div>
      </article>

      <footer className="border-t border-white/15 px-5 py-8 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center">
          <LegalLinks />
        </div>
        <p className="t-caps mt-6 font-normal tracking-[.14em] text-white/30">© 2026 BYCE Technologies LLP</p>
      </footer>
    </main>
  );
}

function LegalLinks() {
  return (
    <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
      {LEGAL_LINKS.map(({ label, href }) => (
        <a
          key={href}
          href={href}
          className="t-caps font-normal tracking-[.14em] text-white/45 transition-colors hover:text-white"
        >
          {label}
        </a>
      ))}
    </nav>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-white/15 py-8 first:border-t-0 first:pt-0">
      <h2 className="t-caps tracking-[.16em] text-white">{title}</h2>
      <div className="mt-4 space-y-4 text-[15px] leading-[1.75] text-white/65">{children}</div>
    </section>
  );
}
