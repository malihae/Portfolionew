import type { Metadata } from "next";
import Container from "@/components/Container";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch for internships, research collaboration, or general questions.",
};

export default function ContactPage() {
  return (
    <Container className="py-20">
      <p className="eyebrow mb-4">Get in Touch</p>
      <h1 className="max-w-2xl font-display text-h1 font-semibold tracking-tight">
        Let's talk.
      </h1>
      <p className="mt-5 max-w-xl text-ash-600 dark:text-ash-300">
        Open to research internships, AI/ML and software engineering roles,
        and collaboration on interpretable systems. I usually reply within
        two business days.
      </p>

      <div className="mt-16 grid gap-14 md:grid-cols-[1fr_1.2fr]">
        <div className="space-y-8">
          <div>
            <h3 className="eyebrow mb-2">Email</h3>
            <a href="mailto:malihae866@gmail.com" className="text-lg font-medium hover:text-brass-dark">
              malihae866@gmail.com
            </a>
          </div>
          <div>
            <h3 className="eyebrow mb-2">Elsewhere</h3>
            <ul className="space-y-1.5 text-ash-600 dark:text-ash-300">
              <li><a href="https://github.com/[your-username]" className="hover:text-brass-dark">GitHub</a></li>
              <li><a href="https://linkedin.com/in/[your-username]" className="hover:text-brass-dark">LinkedIn</a></li>
              <li><a href="/resume.pdf" className="hover:text-brass-dark">Download resume (PDF)</a></li>
            </ul>
          </div>
          <div>
            <h3 className="eyebrow mb-2">Location</h3>
            <p className="text-ash-600 dark:text-ash-300">Lahore, Pakistan · Open to remote & relocation</p>
          </div>
          <div>
            <h3 className="eyebrow mb-2">Availability</h3>
            <p className="text-ash-600 dark:text-ash-300">Available for internships starting [Month, Year]</p>
          </div>
        </div>

        <ContactForm />
      </div>
    </Container>
  );
}
