import type { Metadata } from "next";
import Container from "@/components/Container";
import { education } from "@/lib/data";

export const metadata: Metadata = {
  title: "Education",
  description: "Academic background, coursework, and academic achievements.",
};

export default function EducationPage() {
  return (
    <Container className="py-20">
      <p className="eyebrow mb-4">Academic Background</p>
      <h1 className="max-w-2xl font-display text-h1 font-semibold tracking-tight">
        Education
      </h1>

      <div className="mt-14 space-y-10">
        {education.map((e) => (
          <div
            key={e.institution}
            className="rounded-lg border border-paper-border p-8 dark:border-ink-border"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="font-display text-h3 font-semibold">{e.degree}</h2>
              <span className="font-mono text-caption text-ash-400">{e.duration}</span>
            </div>
            <p className="mt-1 text-ash-500 dark:text-ash-400">{e.institution}</p>
            <p className="mt-1 text-sm">
              <span className="font-medium">GPA:</span> {e.gpa}
            </p>

            <div className="mt-6 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="eyebrow mb-3">Relevant coursework</h3>
                <ul className="flex flex-wrap gap-2">
                  {e.coursework.map((c) => (
                    <li
                      key={c}
                      className="rounded-full bg-ash-100 px-3 py-1 text-sm text-ash-700 dark:bg-ash-800 dark:text-ash-200"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="eyebrow mb-3">Highlights</h3>
                <ul className="space-y-2 text-sm text-ash-600 dark:text-ash-300">
                  {e.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="text-sage">▲</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}
