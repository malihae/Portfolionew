import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { researchMaterials } from "@/lib/data";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research interests and undergraduate research work in explainable AI, computer vision, and fault diagnosis.",
};

export default function ResearchPage() {
  return (
    <Container className="py-20">
      <p className="eyebrow mb-4">Research</p>
      <h1 className="max-w-2xl font-display text-h1 font-semibold tracking-tight">
        Toward AI systems that show their work.
      </h1>
      <p className="mt-5 max-w-2xl text-ash-600 dark:text-ash-300">
        My research interests center on explainability and interpretability
        in applied machine learning — not interpretability as an
        afterthought, but as a design constraint from the start.
      </p>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-paper-border p-7 dark:border-ink-border">
          <p className="eyebrow mb-2">2025 — Present</p>
          <h2 className="font-display text-h4 font-semibold">
            Explainable AI for Fault Diagnosis
          </h2>
          <p className="mt-3 text-sm text-ash-600 dark:text-ash-300">
            Undergraduate research supporting the development and evaluation
            of explainable AI methods applied to fault-diagnosis problems,
            under faculty supervision at UMT. Focused on making model
            decisions legible to the engineers who have to act on them.
          </p>
          <p className="mt-4 eyebrow">Supervisor</p>
          <p className="text-sm text-ash-500 dark:text-ash-400">[Supervisor Name — Faculty of Computer Science, UMT]</p>
        </div>

        <div className="rounded-lg border border-paper-border p-7 dark:border-ink-border">
          <p className="eyebrow mb-2">2024 — 2025</p>
          <h2 className="font-display text-h4 font-semibold">
            CNN-Based Computer Vision
          </h2>
          <p className="mt-3 text-sm text-ash-600 dark:text-ash-300">
            Research assistantship in convolutional neural network
            approaches to computer vision tasks, building the experimental
            foundation that carried into my later explainability-focused
            work.
          </p>
          <p className="mt-4 eyebrow">Supervisor</p>
          <p className="text-sm text-ash-500 dark:text-ash-400">[Supervisor Name — Faculty of Computer Science, UMT]</p>
        </div>
      </div>

      <div className="mt-20">
        <SectionHeading eyebrow="Output" title="Publications & presentations" />
        <div className="mt-8 rounded-lg border border-dashed border-ash-300 p-8 text-center text-sm text-ash-400 dark:border-ash-600">
          [Publications, posters, and conference presentations will be listed
          here as they are completed — e.g. "Poster, [Conference Name],
          2026."]
        </div>
      </div>

      <div className="mt-20">
        <SectionHeading
          eyebrow="Materials"
          title="Presentations & project materials"
          description="Certificates, reports, and source files behind the work above and a few adjacent projects — linked from Drive."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {researchMaterials.map((m) => (
            <div
              key={m.title}
              className="rounded-lg border border-paper-border p-7 dark:border-ink-border"
            >
              <p className="eyebrow mb-2">{m.context}</p>
              <h3 className="font-display text-h4 font-semibold">{m.title}</h3>
              <p className="mt-3 text-sm text-ash-600 dark:text-ash-300">{m.description}</p>
              <div className="mt-5 flex flex-wrap gap-4">
                {m.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-brass-dark hover:underline"
                  >
                    {l.label} ↗
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20 max-w-2xl">
        <SectionHeading
          eyebrow="Looking ahead"
          title="Research goals"
          description="I'm aiming to extend this work into graduate research on interpretable machine learning — building methods that make model behavior legible without sacrificing performance, and applying them to domains like diagnostics and education where trust in the model's reasoning matters as much as its accuracy."
        />
      </div>
    </Container>
  );
}
