"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: wire to a form endpoint (Formspree, Resend, or a Next.js API route)
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-lg border border-sage/40 bg-sage/10 p-8" role="status">
        <p className="font-display text-h4 font-semibold">Message sent.</p>
        <p className="mt-2 text-sm text-ash-600 dark:text-ash-300">
          Thanks for reaching out — I'll get back to you within two business
          days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" type="text" required />
        <Field id="email" label="Email" type="email" required />
      </div>
      <Field id="subject" label="What's this about?" type="text" required />
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          className="w-full rounded-md border border-ash-300 bg-transparent px-4 py-3 text-sm focus:border-brass dark:border-ash-600"
        />
      </div>
      <button
        type="submit"
        className="rounded-md bg-ink px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ash-800 dark:bg-brass dark:text-ink dark:hover:bg-brass-light"
      >
        Send message
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  type,
  required,
}: {
  id: string;
  label: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        className="w-full rounded-md border border-ash-300 bg-transparent px-4 py-2.5 text-sm focus:border-brass dark:border-ash-600"
      />
    </div>
  );
}
