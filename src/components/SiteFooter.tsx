import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-[color:var(--border)]/60">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-sm text-[color:var(--muted)]">
        <p>© {new Date().getFullYear()} ExplainShot. All rights reserved.</p>
        <nav className="flex flex-wrap items-center gap-6">
          <Link
            href="/privacy"
            className="hover:text-[color:var(--foreground)] transition-colors"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="hover:text-[color:var(--foreground)] transition-colors"
          >
            Terms
          </Link>
          <Link
            href="/contact"
            className="hover:text-[color:var(--foreground)] transition-colors"
          >
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
