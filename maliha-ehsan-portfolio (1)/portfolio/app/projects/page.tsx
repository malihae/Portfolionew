import type { Metadata } from "next";
import Container from "@/components/Container";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Compiler construction, applied AI, and full-stack projects built by Maliha Ehsan — from an LL(1) compiler front-end to an AI career-guidance platform.",
};

export default function ProjectsPage() {
  return (
    <Container className="py-20">
      <p className="eyebrow mb-4">Work</p>
      <h1 className="max-w-2xl font-display text-h1 font-semibold tracking-tight">
        Projects
      </h1>
      <p className="mt-5 max-w-xl text-ash-600 dark:text-ash-300">
        Each project below is shipped end to end — problem framing,
        architecture, and honest notes on what I'd do differently next time.
      </p>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </Container>
  );
}
