import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SectionHeading } from "@/components/SectionHeading";

const SUPPORT_EMAIL = "explainshot.support@gmail.com";

const features = [
  {
    title: "Solve math, step-by-step",
    body: "Snap an equation, a worksheet, or a textbook problem. ExplainShot walks through the solution one clear step at a time.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M5 7h14M5 12h14M5 17h9"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Explain code & errors",
    body: "Stack traces, snippets, build failures — get a plain-English breakdown of what's happening and a suggested fix.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="m9 8-4 4 4 4M15 8l4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Simplify dense text",
    body: "Legal docs, medical reports, research papers, foreign languages. Pick a level — ELI5, Beginner, Expert — and get a readable summary.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M4 6h16M4 10h16M4 14h10M4 18h6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const steps = [
  {
    n: "1",
    title: "Take a screenshot",
    body: "Anything on your screen — math, code, an article, a receipt.",
  },
  {
    n: "2",
    title: "Tap Share → ExplainShot",
    body: "From the iOS Share sheet, choose ExplainShot. No typing, no searching.",
  },
  {
    n: "3",
    title: "Read the explanation",
    body: "A clear summary, key points, and a detailed breakdown — in seconds.",
  },
];

const screenshots = [
  {
    src: "/screenshots/IMG_8566.PNG",
    alt: "ExplainShot home screen with a large blue button reading 'Tap to pick a screenshot'.",
  },
  {
    src: "/screenshots/IMG_8567.PNG",
    alt: "ExplainShot generating an explanation, with a circular progress indicator.",
  },
  {
    src: "/screenshots/IMG_8568.PNG",
    alt: "Explanation view showing Explain Level selector, a Summary card, and Key Points for a worn-out tester tag.",
  },
  {
    src: "/screenshots/IMG_8762.PNG",
    alt: "Expert-level explanation of a CBC blood report with summary and key points.",
  },
  {
    src: "/screenshots/IMG_8769.PNG",
    alt: "Detail view with key points and a Suggested Actions row.",
  },
  {
    src: "/screenshots/IMG_8569.PNG",
    alt: "History tab listing past explanations, each with a thumbnail and label.",
  },
];

const faqs = [
  {
    q: "How does ExplainShot work?",
    a: "Take a screenshot of anything, open the iOS Share sheet, and pick ExplainShot. The app reads the image and produces a summary, key points, and a detailed explanation tailored to the level you choose (ELI5, Beginner, or Expert).",
  },
  {
    q: "What kinds of things can it explain?",
    a: "Math problems, code and error messages, dense text, screenshots of articles, foreign-language documents, charts, forms, lab reports — anything visible on your screen.",
  },
  {
    q: "Is there a free tier?",
    a: "Yes. ExplainShot includes a daily allowance of free explanations. If you need more, you can upgrade from inside the app.",
  },
  {
    q: "Can I see past explanations?",
    a: "Every explanation is saved to the History tab so you can search, revisit, and reference it later.",
  },
  {
    q: "How do I get help or report a problem?",
    a: `Email us at ${SUPPORT_EMAIL} and we'll get back to you. Please include a description of the issue and, if possible, the screenshot you were trying to explain.`,
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 h-[420px] w-[420px] rounded-full bg-[color:var(--accent)]/25 blur-3xl"
          />
          <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-24 text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-white/60 px-3 py-1 text-xs font-medium text-[color:var(--muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" />
              For iPhone
            </p>
            <h1 className="mt-6 text-4xl sm:text-6xl font-bold tracking-tight text-[color:var(--foreground)]">
              Screenshot in.
              <br />
              <span className="text-[color:var(--accent)]">
                Explanation out.
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-[color:var(--muted)] leading-relaxed">
              ExplainShot instantly explains anything you screenshot — math,
              code, dense text, anywhere on your phone. Like Photomath, but for
              everything.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              {/* TODO: <a href="APP_STORE_URL"> App Store badge </a> — wire up once the app is approved. */}
              <span className="inline-flex h-12 items-center justify-center rounded-full border border-dashed border-[color:var(--border)] px-5 text-sm text-[color:var(--muted)]">
                Coming soon to the App Store
              </span>
              <Link
                href="#features"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[color:var(--foreground)] px-6 text-sm font-medium text-white hover:opacity-90 transition-opacity"
              >
                See what it does
              </Link>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading
            eyebrow="Features"
            title="Built for anything on your screen"
            description="No typing. No searching. No friction. Just a screenshot and a clear answer."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] p-6 shadow-sm"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--accent)]/10 text-[color:var(--accent)]">
                  {f.icon}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-[color:var(--foreground)]">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted)]">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading
            eyebrow="How it works"
            title="Three steps. A few seconds."
          />
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <li
                key={s.n}
                className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] p-6 shadow-sm"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--foreground)] text-white text-sm font-semibold">
                  {s.n}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-[color:var(--foreground)]">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted)]">
                  {s.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Screenshots */}
        <section id="screenshots" className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading
            eyebrow="Inside the app"
            title="See it in action"
            description="A taste of the home screen, the explanation flow, and your saved history."
          />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
            {screenshots.map((shot) => (
              <div
                key={shot.src}
                className="relative aspect-[9/19.5] overflow-hidden rounded-[2rem] border border-[color:var(--border)] bg-white shadow-md"
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(min-width: 768px) 320px, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-6 py-20">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
          <div className="mt-12 divide-y divide-[color:var(--border)] rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)]">
            {faqs.map((f) => (
              <details key={f.q} className="group p-6 open:bg-white">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left text-base font-medium text-[color:var(--foreground)]">
                  {f.q}
                  <span
                    aria-hidden
                    className="mt-1 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full border border-[color:var(--border)] text-[color:var(--muted)] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[color:var(--muted)]">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-3xl px-6 py-20">
          <div className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--card)] p-10 text-center shadow-sm">
            <SectionHeading
              eyebrow="Support"
              title="Need a hand?"
              description="We read every email. Reach out and we'll usually reply within a couple of days."
            />
            <div className="mt-8 flex flex-col items-center gap-3">
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="inline-flex h-12 items-center justify-center rounded-full bg-[color:var(--accent)] px-6 text-sm font-medium text-white hover:opacity-90 transition-opacity"
              >
                Email {SUPPORT_EMAIL}
              </a>
              <Link
                href="/contact"
                className="text-sm text-[color:var(--muted)] hover:text-[color:var(--foreground)] transition-colors"
              >
                More contact options →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
