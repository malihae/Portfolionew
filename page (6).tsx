import type { Metadata } from "next";
import Container from "@/components/Container";
import SkillBar from "@/components/SkillBar";
import { skills } from "@/lib/data";

export const metadata: Metadata = {
  title: "Skills",
  description: "Technical skill breakdown across languages, AI/ML, systems, and tools.",
};

export default function SkillsPage() {
  return (
    <Container className="py-20">
      <p className="eyebrow mb-4">Capabilities</p>
      <h1 className="max-w-2xl font-display text-h1 font-semibold tracking-tight">
        Skills
      </h1>
      <p className="mt-5 max-w-xl text-ash-600 dark:text-ash-300">
        Self-assessed proficiency, grounded in shipped project work rather
        than course completion alone.
      </p>

      <div className="mt-16 grid gap-x-14 gap-y-12 md:grid-cols-2">
        {skills.map((cat) => (
          <div key={cat.category}>
            <h2 className="mb-5 font-display text-h4 font-semibold">{cat.category}</h2>
            <div className="space-y-5">
              {cat.skills.map((s) => (
                <SkillBar key={s.name} name={s.name} level={s.level} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}
