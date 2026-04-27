import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Privacy Policy — ExplainShot",
  description: "Privacy Policy for the ExplainShot iOS app.",
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 mx-auto w-full max-w-3xl px-6 py-20">
        <h1 className="text-4xl font-bold tracking-tight text-[color:var(--foreground)]">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-[color:var(--muted)]">
          Effective Date: April 26, 2026
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-[color:var(--foreground)]">
          <p>
            ExplainShot (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;the
            app&rdquo;) is built to help you understand what&apos;s on your
            screen by analyzing screenshots you choose to share. We take your
            privacy seriously and collect as little data as possible.
          </p>

          <section>
            <h2 className="text-xl font-semibold">Information We Process</h2>
            <ul className="mt-3 space-y-3 list-disc pl-5 text-[color:var(--muted)]">
              <li>
                <span className="font-medium text-[color:var(--foreground)]">
                  Screenshots &amp; Images:
                </span>{" "}
                When you submit a screenshot, the image is sent to our AI
                processing provider (OpenAI) solely to generate an explanation.
                Images are not stored on our servers and are not used to train
                AI models.
              </li>
              <li>
                <span className="font-medium text-[color:var(--foreground)]">
                  Subscription Data:
                </span>{" "}
                Purchases are processed by Apple. We use RevenueCat to manage
                subscription status (active, expired, trial). RevenueCat
                receives an anonymous user identifier — not your name, email,
                or Apple ID.
              </li>
              <li>
                <span className="font-medium text-[color:var(--foreground)]">
                  Diagnostic Data:
                </span>{" "}
                We may collect anonymous crash logs and performance metrics to
                improve app stability. This data cannot be used to identify
                you.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold">
              Information We Do NOT Collect
            </h2>
            <ul className="mt-3 space-y-2 list-disc pl-5 text-[color:var(--muted)]">
              <li>We do not collect your name, email, phone number, or address.</li>
              <li>We do not require an account.</li>
              <li>We do not sell or share data with advertisers.</li>
              <li>We do not track you across other apps or websites.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold">Third-Party Services</h2>
            <ul className="mt-3 space-y-2 list-disc pl-5 text-[color:var(--muted)]">
              <li>
                <span className="font-medium text-[color:var(--foreground)]">
                  OpenAI
                </span>{" "}
                — image understanding (
                <a
                  href="https://openai.com/policies/privacy-policy"
                  className="text-[color:var(--accent)] hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  openai.com/policies/privacy-policy
                </a>
                )
              </li>
              <li>
                <span className="font-medium text-[color:var(--foreground)]">
                  RevenueCat
                </span>{" "}
                — subscription management (
                <a
                  href="https://www.revenuecat.com/privacy"
                  className="text-[color:var(--accent)] hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  revenuecat.com/privacy
                </a>
                )
              </li>
              <li>
                <span className="font-medium text-[color:var(--foreground)]">
                  Apple
                </span>{" "}
                — payments and App Store delivery
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold">Data Retention</h2>
            <p className="mt-3 text-[color:var(--muted)]">
              Screenshots are processed in real time and discarded immediately
              after the explanation is returned. We do not maintain a history
              of your images on our servers. Any history shown inside the app
              is stored locally on your device only.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">Children&apos;s Privacy</h2>
            <p className="mt-3 text-[color:var(--muted)]">
              ExplainShot is not directed to children under 13. We do not
              knowingly collect data from children.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">Your Rights</h2>
            <p className="mt-3 text-[color:var(--muted)]">
              Because we do not store personal data tied to you, there is
              generally nothing to delete on our side. You can delete
              locally-stored history at any time by removing the app. For
              subscription questions, contact Apple Support.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">Changes</h2>
            <p className="mt-3 text-[color:var(--muted)]">
              We may update this policy. Material changes will be reflected by
              updating the Effective Date above.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">Contact</h2>
            <p className="mt-3 text-[color:var(--muted)]">
              Questions? Email{" "}
              <a
                href="mailto:explainshot.support@gmail.com"
                className="text-[color:var(--accent)] hover:underline"
              >
                explainshot.support@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
