import Image from "next/image";
import { Experience, Skills } from "@/components/Background";
import { Contact } from "@/components/Contact";
import { ProjectBoard } from "@/components/ProjectBoard";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/data/site";

export default function Home() {
  return (
    <>
      <a
        href="#content"
        className="absolute top-0 left-0 z-50 -translate-y-full rounded-br-lg bg-accent px-4 py-3 text-sm font-semibold text-bg focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="content">
        <div className="mx-auto flex max-w-[88rem] flex-col gap-4 px-5 py-7 md:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-14 lg:py-4">
          <div className="flex items-center gap-4">
            <Image
              src={site.photo}
              alt={`Portrait of ${site.name}`}
              width={800}
              height={1000}
              sizes="72px"
              loading="eager"
              className="h-[72px] w-[72px] shrink-0 rounded-full object-cover object-top"
            />
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                {site.name}
              </h1>
              <p className="text-lg text-ink-soft">{site.role}</p>
            </div>
          </div>
          <div className="max-w-xl">
            <p className="leading-relaxed text-pretty text-ink">{site.tagline}</p>
            <p className="mt-1 text-sm text-ink-soft">
              Based in {site.location}. {site.availability}.
            </p>
          </div>
        </div>
        <ProjectBoard />
        <div className="mx-auto max-w-[88rem] space-y-20 px-5 py-20 md:px-10">
          <Experience />
          <Skills />
          <Contact />
        </div>
      </main>
      <footer className="mx-auto w-full max-w-[88rem] px-5 pb-10 text-sm text-ink-faint md:px-10">
        Designed and built by {site.name} with Next.js and Tailwind CSS, set in Geist.
      </footer>
    </>
  );
}
