import Link from "next/link";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import SignatureGraph from "@/components/SignatureGraph";
import ProjectCard from "@/components/ProjectCard";
import Stat from "@/components/Stat";
import SkillBar from "@/components/SkillBar";
import { projects, skills, stats } from "@/lib/data";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      {/* HERO */}
      <section className="pt-16 md:pt-24">
        <Container className="grid items-center gap-12 md:grid-cols-2 md:gap-8">
          <div>
            <p className="eyebrow mb-5">Final-Year CS Student · Lahore, Pakistan</p>
            <h1 className="font-display text-h1 font-semibold tracking-tight">
              I build systems that explain their own reasoning.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-ash-600 dark:text-ash-300">
              I work at the intersection of compilers and machine learning —
              from an LL(1) parser that turns source code into typed
              intermediate representation, to explainable AI models that turn
              predictions into reasons. Currently building{" "}
              <span className="font-medium text-ink dark:text-paper">
                Student Guide AI
              </span>, an AI career-counseling platform, and open to research
              and software engineering internships.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="rounded-md bg-ink px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ash-800 dark:bg-brass dark:text-ink dark:hover:bg-brass-light"
              >
                View Projects
              </Link>
              <Link
                href="/contact"
                className="rounded-md border border-ash-300 px-6 py-3 text-sm font-semibold transition-colors hover:border-brass hover:text-brass-dark dark:border-ash-600"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          <div className="flex justify-center text-ash-400 md:justify-end">
            <SignatureGraph />
          </div>
        </Container>
      </section>

      {/* STATS */}
      <section className="mt-24 border-y border-paper-border py-10 dark:border-ink-border">
        <Container className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s) => (
            <Stat key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
          ))}
        </Container>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="mt-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Selected Work"
              title="Featured projects"
              description="Compilers, applied AI, and full-stack builds — each shipped end to end."
            />
            <Link href="/projects" className="text-sm font-semibold text-brass-dark hover:underline">
              View all projects →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </Container>
      </section>

      {/* RESEARCH HIGHLIGHT */}
      <section className="mt-28">
        <Container className="grid gap-10 rounded-xl border border-paper-border bg-paper-soft p-8 dark:border-ink-border dark:bg-ink-soft md:grid-cols-[1fr_1.3fr] md:p-12">
          <SectionHeading
            eyebrow="Research"
            title="Explainable AI & computer vision"
          />
          <div>
            <p className="text-ash-600 dark:text-ash-300">
              I've worked under faculty supervision across two research
              tracks at UMT: convolutional neural networks for computer
              vision, and explainable AI methods applied to fault diagnosis.
              Both push toward the same question — not just whether a model
              is right, but why.
            </p>
            <Link href="/research" className="mt-5 inline-block text-sm font-semibold text-brass-dark hover:underline">
              Explore research →
            </Link>
          </div>
        </Container>
      </section>

      {/* SKILLS PREVIEW */}
      <section className="mt-28">
        <Container>
          <SectionHeading eyebrow="Capabilities" title="Technical skills" />
          <div className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {skills.slice(0, 2).map((cat) => (
              <div key={cat.category}>
                <h3 className="mb-4 font-display text-h4 font-semibold">{cat.category}</h3>
                <div className="space-y-4">
                  {cat.skills.map((s) => (
                    <SkillBar key={s.name} name={s.name} level={s.level} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <Link href="/skills" className="mt-8 inline-block text-sm font-semibold text-brass-dark hover:underline">
            See full skill set →
          </Link>
        </Container>
      </section>

      {/* CONTACT CTA */}
      <section className="mt-28">
        <Container className="rounded-xl bg-ink px-8 py-16 text-center text-paper dark:bg-brass dark:text-ink md:px-16">
          <h2 className="font-display text-h2 font-semibold">
            Let's build something worth explaining.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-ash-300 dark:text-ink/80">
            Open to research internships, AI/ML and software engineering
            roles, and collaboration on interpretable systems.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-md bg-brass px-7 py-3 text-sm font-semibold text-ink transition-colors hover:bg-brass-light dark:bg-ink dark:text-paper dark:hover:bg-ash-800"
          >
            Start a conversation
          </Link>
        </Container>
      </section>
    </>
  );
}
