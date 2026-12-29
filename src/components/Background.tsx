import Link from "next/link";
import { site } from "@/data/site";

/** Position in `site.experience` of the entry recruiters look for first; it starts open. */
const LATEST_EMPLOYER = 1;

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="grid gap-8 lg:grid-cols-12 lg:gap-14"
    >
      <div className="floats lg:col-span-5">
        <h2 id="experience-title" className="section-title">
          Experience
        </h2>
        <div className="mt-6 max-w-prose space-y-4 leading-relaxed text-ink-soft">
          <p>
            I work AI-first with Claude Code and Cursor, and keep that work honest with review
            checklists and tests. I mentor developers and like working directly with founders.
          </p>
          <p>
            In my own projects I also work in Python and with the Claude API and MCP. I build AI
            assistants that ask a person before anything final happens, contract search with checked
            quotes, and 3D tools for the web.
          </p>
          <p>
            <Link
              href="/cv"
              className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:text-accent"
            >
              Read the full CV
            </Link>
          </p>
        </div>
      </div>
      <ol data-rail="lines" className="lg:col-span-7">
        {site.experience.map((job, index) => (
          <li key={`${job.company}-${job.period}`} className="floats border-t border-line-strong last:border-b">
            <details open={index === LATEST_EMPLOYER} className="disclosure group">
              <summary className="flex cursor-pointer items-baseline gap-4 py-5 focus-visible:outline-2 focus-visible:outline-accent">
                <span className="grow sm:flex sm:items-baseline sm:justify-between sm:gap-6">
                  <span className="block">
                    <span className="text-2xl font-medium tracking-[-0.03em] text-ink">{job.company}</span>
                    <span className="block text-sm text-ink-soft">{job.title}</span>
                  </span>
                  <span className="block text-sm text-ink-faint tabular-nums sm:text-right">
                    {job.period}
                    <span className="block">{job.place}</span>
                  </span>
                </span>
                <svg
                  viewBox="0 0 16 16"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden
                  className="shrink-0 self-center text-ink-faint transition-transform group-open:rotate-180 motion-reduce:transition-none"
                >
                  <path d="m3 6 5 5 5-5" />
                </svg>
              </summary>
              <div className="max-w-prose pr-8 pb-5 text-sm leading-relaxed text-ink-soft">
                <ul className="list-disc space-y-1.5 pl-4">
                  {job.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-3 text-ink-faint">Projects: {job.projects}</p>
              </div>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title" className="section-title">
        Skills
      </h2>
      <dl data-rail="line" className="mt-10 grid gap-x-14 md:grid-cols-2 xl:grid-cols-3">
        {[...site.skillGroups, { label: "Education", items: [site.education] }].map((group) => (
          <div key={group.label} className="floats border-t border-line-strong pt-3 pb-5 md:pt-4 md:pb-7">
            <dt className="font-semibold text-ink">{group.label}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-ink-soft md:text-base">{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
