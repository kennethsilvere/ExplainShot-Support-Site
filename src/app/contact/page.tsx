import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const SUPPORT_EMAIL = "explainshot.support@gmail.com";

export const metadata: Metadata = {
  title: "Contact — ExplainShot",
  description: "Get support or send feedback for the ExplainShot iOS app.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 mx-auto w-full max-w-3xl px-6 py-20">
        <h1 className="text-4xl font-bold tracking-tight text-[color:var(--foreground)]">
          Contact
        </h1>
        <p className="mt-4 text-base text-[color:var(--muted)]">
          The fastest way to reach us is by email — we read every message and
          usually reply within a couple of days.
        </p>

        <div className="mt-10 rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] p-6">
          <p className="text-sm font-medium uppercase tracking-wide text-[color:var(--muted)]">
            Email
          </p>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="mt-2 inline-flex text-lg font-semibold text-[color:var(--accent)] hover:underline"
          >
            {SUPPORT_EMAIL}
          </a>
        </div>

        <div className="mt-6 rounded-2xl border border-dashed border-[color:var(--border)] bg-[color:var(--card)] p-6 text-sm leading-relaxed text-[color:var(--muted)]">
          <p className="font-medium text-[color:var(--foreground)]">
            Tips for faster help
          </p>
          <p className="mt-3">
            Email is usually the quickest path. Please include your device and
            iOS version, and a screenshot of anything that isn&apos;t working
            as expected.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
