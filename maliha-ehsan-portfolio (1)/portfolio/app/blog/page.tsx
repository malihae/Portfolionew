import type { Metadata } from "next";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Blog",
  description: "Technical writing on AI, compilers, and applied research.",
};

const posts = [
  {
    title: "What Building a Compiler Front-End Taught Me About Debugging",
    excerpt:
      "Notes from implementing LL(1) parsing and scoped symbol tables for MiniLang++ — and why grammar ambiguity is a great teacher.",
    category: "Compilers",
    readTime: "6 min read",
  },
  {
    title: "Explainability Isn't a Feature You Add Later",
    excerpt:
      "Lessons from research on explainable AI for fault diagnosis, and why interpretability has to be a design constraint from day one.",
    category: "AI/ML",
    readTime: "8 min read",
  },
  {
    title: "Designing Peer-Comparison Matching for Student Guide AI",
    excerpt:
      "How I combined personality profiling with real graduate outcome data — and where the Claude API earns its place in the stack.",
    category: "Product",
    readTime: "7 min read",
  },
];

export default function BlogPage() {
  return (
    <Container className="py-20">
      <p className="eyebrow mb-4">Writing</p>
      <h1 className="max-w-2xl font-display text-h1 font-semibold tracking-tight">
        Blog
      </h1>
      <p className="mt-5 max-w-xl text-ash-600 dark:text-ash-300">
        Technical notes on the projects and research above — written for
        anyone who wants the details behind the summary.
      </p>

      {/* Search + tag filter — wire up to a real CMS or MDX index when posts are added */}
      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          placeholder="Search articles…"
          aria-label="Search articles"
          className="w-full max-w-xs rounded-md border border-ash-300 bg-transparent px-4 py-2 text-sm focus:border-brass dark:border-ash-600 sm:w-auto"
        />
        <div className="flex flex-wrap gap-2">
          {["All", "AI/ML", "Compilers", "Product"].map((tag) => (
            <button
              key={tag}
              type="button"
              className="rounded-full border border-ash-300 px-3 py-1 text-sm text-ash-600 hover:border-brass hover:text-brass-dark dark:border-ash-600 dark:text-ash-300"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 space-y-8">
        {posts.map((p) => (
          <article
            key={p.title}
            className="border-b border-paper-border pb-8 dark:border-ink-border"
          >
            <p className="eyebrow mb-2">{p.category} · {p.readTime}</p>
            <h2 className="font-display text-h4 font-semibold hover:text-brass-dark">
              {p.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-ash-600 dark:text-ash-300">
              {p.excerpt}
            </p>
          </article>
        ))}
      </div>

      <p className="mt-12 text-sm text-ash-400">
        [Connect this index to an MDX content collection — see README §
        Content Model — to make these posts real, linkable pages with related
        posts and reading-time calculation.]
      </p>
    </Container>
  );
}
