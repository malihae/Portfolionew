import type { Metadata } from "next";
import Container from "@/components/Container";
import { certifications } from "@/lib/data";

export const metadata: Metadata = {
  title: "Certifications",
  description: "Certifications and structured training programs completed.",
};

export default function CertificationsPage() {
  return (
    <Container className="py-20">
      <p className="eyebrow mb-4">Credentials</p>
      <h1 className="max-w-2xl font-display text-h1 font-semibold tracking-tight">
        Certifications
      </h1>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {certifications.map((c) => (
          <div
            key={c.name}
            className="rounded-lg border border-paper-border p-7 dark:border-ink-border"
          >
            <h2 className="font-display text-h4 font-semibold">{c.name}</h2>
            <p className="mt-1 text-sm text-ash-500 dark:text-ash-400">{c.provider}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {c.skills.map((s) => (
                <li
                  key={s}
                  className="rounded-full bg-ash-100 px-3 py-1 font-mono text-caption text-ash-600 dark:bg-ash-800 dark:text-ash-300"
                >
                  {s}
                </li>
              ))}
            </ul>
            <a
              href={c.verifyUrl}
              className="mt-5 inline-block text-sm font-semibold text-brass-dark hover:underline"
            >
              Verify credential →
            </a>
          </div>
        ))}
      </div>
    </Container>
  );
}
