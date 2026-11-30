import type { ReactNode } from "react";

const LEGAL_LINKS = [
  { label: "TERMS & CONDITIONS", href: "/terms" },
  { label: "PRIVACY POLICY", href: "/privacy" },
  { label: "REFUNDS", href: "/terms#refunds" },
  { label: "FAIR USE", href: "/terms#fair-use" },
  { label: "CONTACT", href: "/contact" },
] as const;

export function LegalShell({
  index,
  title,
  summary,
  updated,
  children,
}: {
  index: string;
  title: ReactNode;
  summary: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <main className="site-shell min-h-screen bg-[#101112] text-[#f3f0e8] selection:bg-[#b8ee3e] selection:text-black">
      <header className="flex items-center justify-between border-b border-white/15 px-5 py-5 md:px-10">
        <a href="/" className="t-display flex items-center gap-2 text-[1.35rem]">
          BYCE<span className="h-2 w-2 rounded-full bg-[#b8ee3e]" />
        </a>
        <a href="/" className="t-caps tracking-[.14em] text-white/55 transition-colors hover:text-[#b8ee3e]">
          BACK TO SITE ↗
        </a>
      </header>

      <article className="px-5 pb-20 pt-14 md:px-10 md:pt-20">
        <p className="t-caps tracking-[.2em] text-[#b8ee3e]">[ {index} ]</p>
        <h1 className="t-display mt-5 max-w-6xl text-[13vw] leading-[.8] md:text-[7.6vw]">{title}</h1>
        <p className="mt-8 max-w-xl text-sm leading-relaxed text-white/60 md:text-base">{summary}</p>
        {updated ? (
          <p className="t-caps mt-8 tracking-[.14em] text-white/35">LAST UPDATED / {updated}</p>
        ) : null}
        <div className="mt-14 max-w-3xl">{children}</div>
      </article>

      <footer className="border-t border-white/15 px-5 py-8 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <a href="/" className="t-display flex w-fit items-center gap-2 text-2xl">
            BYCE<span className="h-2 w-2 rounded-full bg-[#b8ee3e]" />
          </a>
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
          className="t-caps font-normal tracking-[.14em] text-white/45 transition-colors hover:text-[#b8ee3e]"
        >
          {label}
        </a>
      ))}
    </nav>
  );
}

export function LegalSection({
  id,
  number,
  title,
  children,
}: {
  id?: string;
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-white/15 py-8 first:border-t-0 first:pt-0">
      <h2 className="t-caps tracking-[.16em] text-[#b8ee3e]">
        {number} / {title}
      </h2>
      <div className="mt-4 space-y-4 text-[15px] leading-[1.75] text-white/65">{children}</div>
    </section>
  );
}
