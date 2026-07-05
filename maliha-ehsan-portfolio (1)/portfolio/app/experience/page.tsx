import type { Metadata } from "next";
import Container from "@/components/Container";
import Timeline from "@/components/Timeline";
import { experience } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experience",
  description: "Research assistantships, programs, and leadership roles.",
};

export default function ExperiencePage() {
  return (
    <Container className="py-20">
      <p className="eyebrow mb-4">Timeline</p>
      <h1 className="max-w-2xl font-display text-h1 font-semibold tracking-tight">
        Experience
      </h1>
      <p className="mt-5 max-w-xl text-ash-600 dark:text-ash-300">
        Research roles, structured learning programs, and leadership work —
        in roughly the order they happened.
      </p>

      <div className="mt-16 max-w-3xl">
        <Timeline items={experience} />
      </div>
    </Container>
  );
}
