import Link from "next/link";
import Container from "./Container";
import { basePath } from "@/lib/basePath";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-32 border-t border-paper-border dark:border-ink-border">
      <Container className="grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-lg font-semibold">
            Maliha Ehsan<span className="text-brass">.</span>
          </p>
          <p className="mt-3 max-w-xs text-sm text-ash-500 dark:text-ash-400">
            Final-year CS student building interpretable ML systems, compilers,
            and applied AI products.
          </p>
        </div>

        <div>
          <p className="eyebrow mb-3">Navigate</p>
          <ul className="space-y-2 text-sm">
            {[
              ["About", "/about"],
              ["Projects", "/projects"],
              ["Research", "/research"],
              ["Experience", "/experience"],
              ["Blog", "/blog"],
              ["Privacy", "/privacy"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-ash-600 hover:text-brass-dark dark:text-ash-300">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-3">Connect</p>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="mailto:malihae866@gmail.com" className="text-ash-600 hover:text-brass-dark dark:text-ash-300">
                malihae866@gmail.com
              </a>
            </li>
            <li>
              <a href="https://github.com/[your-username]" className="text-ash-600 hover:text-brass-dark dark:text-ash-300">
                GitHub
              </a>
            </li>
            <li>
              <a href="https://linkedin.com/in/[your-username]" className="text-ash-600 hover:text-brass-dark dark:text-ash-300">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`${basePath}/resume.pdf`} className="text-ash-600 hover:text-brass-dark dark:text-ash-300">
                Download Resume
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <Container className="flex flex-col items-start justify-between gap-2 border-t border-paper-border py-6 text-xs text-ash-400 dark:border-ink-border md:flex-row md:items-center">
        <p>© {year} Maliha Ehsan. All rights reserved.</p>
        <p>Built with Next.js, TypeScript & Tailwind CSS.</p>
      </Container>
    </footer>
  );
}
