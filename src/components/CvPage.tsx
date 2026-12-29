import Link from "next/link";
import { site } from "@/data/site";
import { allProjects } from "@/lib/projects";

const link = "underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-current";
const row = "grid gap-x-14 gap-y-4 border-t border-line-strong py-8 md:grid-cols-12 md:py-10";

/** The whole CV on one sheet. Each fact is said once: projects are named under the job they belong to. */
export function CvPage() {
  return (
    <div className="paper min-h-screen">
      <header className="sticky top-3 z-40 flex justify-between px-3 md:top-4 md:px-6">
        <Link href="/" className="bar flex h-12 items-center rounded-full px-5 text-[15px] font-medium">
          Back to portfolio
        </Link>
        <a href={site.cvPdf} download className="bar flex h-12 items-center rounded-full px-5 text-[15px] font-medium">
          Download PDF
        </a>
      </header>

      <main className="mx-auto max-w-[84rem] px-5 pt-16 pb-24 md:px-10 md:pt-24 md:pb-36">
        <h1 className="giant">
          Tuan <i>Tran</i>
        </h1>
        <div className="mt-10 grid gap-x-14 gap-y-8 md:mt-14 md:grid-cols-12">
          <p className="text-xl leading-snug text-pretty md:col-span-8 md:text-3xl md:leading-[1.25] md:tracking-[-0.02em]">
            {site.summary}
          </p>
          <address className="space-y-1.5 not-italic md:col-span-4">
            <p>{site.location}</p>
            <p>
              <a href={`mailto:${site.email}`} className={link}>
                {site.email}
              </a>
            </p>
            <p>
              <a href={site.phoneHref} className={link}>
                {site.phone}
              </a>
            </p>
            <p className="flex gap-5">
              <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
                LinkedIn
              </a>
              <a href={site.social.github} target="_blank" rel="noopener noreferrer" className={link}>
                GitHub
              </a>
            </p>
          </address>
        </div>

        <section aria-labelledby="cv-experience" className="mt-20 md:mt-32">
          <h2 id="cv-experience" className="section-title mb-8 md:mb-12">
            Experience
          </h2>
          {site.experience.map((job) => (
            <article key={job.company} className={row}>
              <div className="md:col-span-4">
                <h3 className="text-2xl font-medium tracking-[-0.03em]">{job.company}</h3>
                <p className="mt-1">{job.title}</p>
                <p className="mt-3 text-sm text-ink-soft tabular-nums">
                  {job.period}
                  <span className="block">{job.place}</span>
                </p>
              </div>
              <div className="md:col-span-8">
                <ul className="list-disc space-y-2.5 pl-4 leading-relaxed text-pretty marker:text-ink-faint">
                  {job.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-5 text-sm leading-relaxed text-ink-soft">Projects: {job.projects}</p>
              </div>
            </article>
          ))}
          <p className="border-t border-line-strong pt-6">
            <Link href="/#work" className={link}>
              See all {allProjects.length} projects with pictures
            </Link>
          </p>
        </section>

        <section aria-labelledby="cv-skills" className="mt-20 md:mt-32">
          <h2 id="cv-skills" className="section-title mb-8 md:mb-12">
            Skills
          </h2>
          <dl className="grid gap-x-14 md:grid-cols-2">
            {[...site.skillGroups, { label: "Education", items: [site.education] }].map((group) => (
              <div key={group.label} className="border-t border-line-strong pt-4 pb-7">
                <dt className="font-semibold">{group.label}</dt>
                <dd className="mt-1 leading-relaxed text-ink-soft">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </div>
  );
}
