import type { Metadata } from "next";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <Container className="max-w-2xl py-20">
      <h1 className="font-display text-h1 font-semibold tracking-tight">Privacy Policy</h1>
      <p className="mt-4 text-sm text-ash-400">Last updated: [Month, Year]</p>

      <div className="mt-10 space-y-8 text-ash-700 dark:text-ash-200">
        <section>
          <h2 className="font-display text-h4 font-semibold">What this site collects</h2>
          <p className="mt-2 text-sm">
            This site collects only what you submit through the contact
            form (name, email, and message) and standard, anonymized
            analytics (page views, referrers) if analytics are enabled.
          </p>
        </section>
        <section>
          <h2 className="font-display text-h4 font-semibold">How it's used</h2>
          <p className="mt-2 text-sm">
            Contact form submissions are used solely to respond to your
            message and are not shared with third parties or used for
            marketing.
          </p>
        </section>
        <section>
          <h2 className="font-display text-h4 font-semibold">Cookies</h2>
          <p className="mt-2 text-sm">
            This site does not use tracking or advertising cookies. If
            analytics are added, they will use privacy-respecting,
            cookie-free measurement.
          </p>
        </section>
        <section>
          <h2 className="font-display text-h4 font-semibold">Contact</h2>
          <p className="mt-2 text-sm">
            Questions about this policy can be sent to{" "}
            <a href="mailto:malihae866@gmail.com" className="text-brass-dark hover:underline">
              malihae866@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </Container>
  );
}
