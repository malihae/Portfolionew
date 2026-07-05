import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Maliha Ehsan — final-year Computer Science student at UMT Lahore, working across explainable AI, computer vision, compiler construction, and youth leadership.",
};

export default function AboutPage() {
  return (
    <Container className="py-20">
      <p className="eyebrow mb-4">About</p>
      <h1 className="max-w-2xl font-display text-h1 font-semibold tracking-tight">
        I care about systems you can trust because you can understand them.
      </h1>

      <div className="mt-14 grid gap-14 md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6 text-ash-700 dark:text-ash-200">
          <p>
            I'm a final-year Computer Science student at the University of
            Management and Technology in Lahore, Pakistan. My academic focus
            spans machine learning, explainable AI, computer vision, natural
            language processing, and compiler construction — a combination
            that sounds broad until you notice the thread running through
            it: I want to know not just that a system works, but why.
          </p>
          <p>
            That question has shown up in very different forms. In compiler
            construction, it meant building MiniLang++, a full front-end
            pipeline from lexing through LL(1) parsing, semantic analysis,
            and intermediate code generation — where "why" is a grammar rule
            you can point to. In my research work under faculty supervision,
            it meant contributing to explainable AI methods for fault
            diagnosis and CNN-based computer vision, where "why" is much
            harder to pin down, and matters even more.
          </p>
          <p>
            Outside of coursework, I'm currently building{" "}
            <span className="font-medium text-ink dark:text-paper">
              Student Guide AI
            </span>
            , an EdTech platform that pairs personality-based matching with
            real graduate outcome data to help students in Pakistan and the
            US make confident decisions about their education and careers —
            using the Claude API to turn that data into guidance a student
            can actually act on.
          </p>
          <p>
            I also hold a community-first philosophy that shows up outside
            of code: I've been involved in youth leadership and global
            diplomacy, biodiversity initiatives, and volunteering, and
            recently applied to the V Kazan Global Youth Summit 2026,
            completing ESCAP behavioral science training as part of that
            work. I built Desi PAKwaan, a browser-based cooking game, as a
            personal project that lets me combine algorithmic problem
            solving with a genuine interest in Pakistani culture.
          </p>

          <div>
            <h2 className="font-display text-h4 font-semibold">Career goals</h2>
            <p className="mt-2">
              I'm looking for research internships and software engineering
              roles where I can work on interpretable, applied AI systems —
              and eventually pursue graduate study in machine learning or
              explainable AI.
            </p>
          </div>
        </div>

        <aside className="space-y-8">
          <div className="rounded-lg border border-paper-border p-6 dark:border-ink-border">
            <h3 className="eyebrow mb-3">Research interests</h3>
            <ul className="space-y-2 text-sm text-ash-600 dark:text-ash-300">
              <li>Explainable AI (XAI) & model interpretability</li>
              <li>Computer vision — convolutional architectures</li>
              <li>Applied NLP & LLM fine-tuning</li>
              <li>Compiler design & programming languages</li>
            </ul>
          </div>

          <div className="rounded-lg border border-paper-border p-6 dark:border-ink-border">
            <h3 className="eyebrow mb-3">Leadership & community</h3>
            <ul className="space-y-2 text-sm text-ash-600 dark:text-ash-300">
              <li>Youth leadership & global diplomacy programs</li>
              <li>Biodiversity initiative volunteer</li>
              <li>V Kazan Global Youth Summit 2026 applicant</li>
              <li>ESCAP behavioral science training</li>
            </ul>
          </div>

          <div className="rounded-lg border border-paper-border p-6 dark:border-ink-border">
            <h3 className="eyebrow mb-3">Values</h3>
            <ul className="space-y-2 text-sm text-ash-600 dark:text-ash-300">
              <li>Community-first thinking, in code and in leadership</li>
              <li>Rigor before polish — correctness comes first</li>
              <li>Technology should explain itself to the people it affects</li>
            </ul>
          </div>
        </aside>
      </div>

      <div className="mt-20">
        <SectionHeading eyebrow="Journey" title="How I got here" />
        <ol className="mt-10 space-y-6 border-l border-paper-border pl-8 dark:border-ink-border">
          {[
            ["2022", "Began BS Computer Science at UMT, Lahore."],
            ["2024", "Joined a CNN / computer vision research track under faculty supervision."],
            ["2025", "Started explainable AI research for fault diagnosis; began Desi PAKwaan as a personal project."],
            ["2026", "Completed Stanford's Code in Place; built MiniLang++ compiler front-end; started Student Guide AI; applied to V Kazan Global Youth Summit."],
          ].map(([year, text]) => (
            <li key={year} className="relative">
              <span className="absolute -left-[2.31rem] top-1.5 h-3 w-3 rounded-full border-2 border-paper bg-parse dark:border-ink" />
              <p className="font-mono text-caption text-ash-400">{year}</p>
              <p className="mt-1 text-ash-700 dark:text-ash-200">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Container>
  );
}
