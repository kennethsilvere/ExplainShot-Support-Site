import Link from "next/link";

const navLinks = [
  { href: "/#features", label: "Features" },
  { href: "/#screenshots", label: "Screenshots" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 backdrop-blur-md bg-[color:var(--background)]/70 border-b border-[color:var(--border)]/60">
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold tracking-tight text-[color:var(--foreground)]"
        >
          <span
            aria-hidden
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[color:var(--accent)] text-white text-sm shadow-sm"
          >
            ES
          </span>
          ExplainShot
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm text-[color:var(--muted)]">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="hover:text-[color:var(--foreground)] transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/privacy"
            className="hover:text-[color:var(--foreground)] transition-colors"
          >
            Privacy
          </Link>
        </nav>
      </div>
    </header>
  );
}
