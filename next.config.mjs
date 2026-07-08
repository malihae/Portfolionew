"use client";

import Link from "next/link";
import { useState } from "react";
import Container from "./Container";
import { basePath } from "@/lib/basePath";

const links = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/research", label: "Research" },
  { href: "/experience", label: "Experience" },
  { href: "/skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-paper-border bg-paper/80 backdrop-blur-md dark:border-ink-border dark:bg-ink/80">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-tight"
          aria-label="Maliha Ehsan — Home"
        >
          Maliha Ehsan<span className="text-brass">.</span>
        </Link>

        <nav className="hidden gap-8 md:flex" aria-label="Primary">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ash-600 transition-colors hover:text-ink dark:text-ash-300 dark:hover:text-paper"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`${basePath}/resume.pdf`}
            className="hidden rounded-md border border-ash-300 px-4 py-2 text-sm font-medium transition-colors hover:border-brass hover:text-brass-dark dark:border-ash-600 md:inline-block"
          >
            Resume
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
            className="rounded-md p-2 md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="block h-0.5 w-6 bg-ink dark:bg-paper" />
            <span className="mt-1.5 block h-0.5 w-6 bg-ink dark:bg-paper" />
          </button>
        </div>
      </Container>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-paper-border bg-paper px-6 py-4 dark:border-ink-border dark:bg-ink md:hidden"
        >
          <ul className="flex flex-col gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-base font-medium"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={`${basePath}/resume.pdf`} className="text-base font-medium text-brass-dark">
                Resume
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
