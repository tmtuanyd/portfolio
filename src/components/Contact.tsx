"use client";

import { useState, type FormEvent } from "react";
import { WaveSheets } from "@/components/intro/WaveSheets";
import { site } from "@/data/site";

type Status = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setError("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      message: String(data.get("message") || "").trim(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error || "Failed to send message.");
      }

      form.reset();
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Failed to send message.");
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-bg text-ink">
      <WaveSheets tone="closing" className="block h-[62svh] w-full" />
      <div className="mx-auto max-w-[120rem] px-5 pt-10 md:px-10 md:pt-16">
        <h2 id="contact-title" className="giant floats">
          Let’s <i>talk</i>
        </h2>
      </div>
      <div className="mx-auto grid max-w-[120rem] gap-12 px-5 pt-10 pb-24 md:px-10 md:pt-20 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <p className="max-w-lg text-xl leading-snug text-pretty text-ink-soft md:text-2xl">
            I&apos;m open to senior full-stack and frontend roles and to freelance projects, with
            teams and founders anywhere.
          </p>
          <p className="mt-6 text-xl md:text-2xl">
            <a
              href={`mailto:${site.email}`}
              className="underline decoration-accent decoration-2 underline-offset-8"
            >
              {site.email}
            </a>
          </p>
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-lg">
            {[
              { label: "WhatsApp", href: site.social.whatsapp },
              { label: "LinkedIn", href: site.social.linkedin },
              { label: "GitHub", href: site.social.github },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-line-strong underline-offset-4 hover:decoration-current"
              >
                {link.label}
              </a>
            ))}
          </p>
        </div>
      <form id="contact-form" data-rail="end" onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
        <label className="block">
          <span className="text-sm font-medium text-ink">
            Name
          </span>
          <input
            name="name"
            required
            disabled={status === "loading"}
            className="mt-2 w-full rounded-xl border border-line-strong bg-bg-elevated px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-accent disabled:opacity-60"
            placeholder="Your name"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-ink">
            Email
          </span>
          <input
            name="email"
            type="email"
            required
            disabled={status === "loading"}
            className="mt-2 w-full rounded-xl border border-line-strong bg-bg-elevated px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-accent disabled:opacity-60"
            placeholder="you@company.com"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-sm font-medium text-ink">
            Message
          </span>
          <textarea
            name="message"
            required
            rows={5}
            disabled={status === "loading"}
            className="mt-2 w-full resize-y rounded-xl border border-line-strong bg-bg-elevated px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-accent disabled:opacity-60"
            placeholder="Tell me about the product, timeline, or role."
          />
        </label>
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-self-start cursor-pointer rounded-full bg-accent px-7 py-3.5 font-medium text-[#0e0e0d] transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "loading" ? "Sending…" : "Send message"}
        </button>

        {status === "success" && (
          <p role="status" className="text-sm text-ink sm:col-span-2">
            Message sent. I&apos;ll get back to you soon.
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="text-sm text-warm sm:col-span-2">
            {error || "Something went wrong. Please try again."}
          </p>
        )}
      </form>
      </div>
      <footer className="mx-auto flex max-w-[120rem] flex-wrap justify-between gap-x-8 gap-y-2 px-5 pb-8 text-sm text-ink-soft md:px-10">
        <p>
          {site.name}, {site.location}
        </p>
        <p>Designed and built by me with Next.js, Three.js and Tailwind CSS.</p>
      </footer>
    </section>
  );
}
