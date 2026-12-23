"use client";

import { useState, type FormEvent } from "react";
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
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="grid gap-8 lg:grid-cols-12 lg:gap-14"
    >
      <div className="lg:col-span-5">
        <h2 id="contact-title" className="text-2xl font-semibold tracking-tight text-ink">
          Have a product worth building? Let&apos;s talk.
        </h2>
        <p className="mt-4 max-w-prose leading-relaxed text-ink-soft">
          I&apos;m open to senior full-stack and frontend roles and to freelance projects, with
          teams and founders anywhere. Email me at{" "}
          <a href={`mailto:${site.email}`} className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:text-accent">
            {site.email}
          </a>{" "}
          or send a message here.
        </p>
      </div>
      <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
        <label className="block">
          <span className="text-sm font-medium text-ink">
            Name
          </span>
          <input
            name="name"
            required
            disabled={status === "loading"}
            className="mt-2 w-full rounded-lg border border-line-strong bg-bg-elevated px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-accent disabled:opacity-60"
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
            className="mt-2 w-full rounded-lg border border-line-strong bg-bg-elevated px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-accent disabled:opacity-60"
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
            className="mt-2 w-full resize-y rounded-lg border border-line-strong bg-bg-elevated px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-accent disabled:opacity-60"
            placeholder="Tell me about the product, timeline, or role."
          />
        </label>
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-self-start rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-bg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "loading" ? "Sending…" : "Send message"}
        </button>

        {status === "success" && (
          <p role="status" className="text-sm text-accent sm:col-span-2">
            Message sent. I&apos;ll get back to you soon.
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="text-sm text-warm sm:col-span-2">
            {error || "Something went wrong. Please try again."}
          </p>
        )}
      </form>
    </section>
  );
}
