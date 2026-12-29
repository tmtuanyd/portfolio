import Image from "next/image";
import { OPENING_SCRIPT } from "./opening";
import { WaveSheets } from "./WaveSheets";
import { site } from "@/data/site";

/** The first screen: who this is, what they do and for whom, above moving waves. */
export function Intro() {
  const [firstName, lastName] = site.name.split(" ");

  return (
    // The script below marks this section before the page is drawn.
    <section aria-label="Introduction" className="intro" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: OPENING_SCRIPT }} />
      <WaveSheets tone="opening" className="absolute inset-0 h-full w-full" />
      <div className="intro-words relative mx-auto max-w-[120rem] px-5 pt-24 md:px-10 md:pt-[13svh]">
        <h1 className="intro-title">
          <span className="intro-line">
            <span>
              {firstName} {lastName}
            </span>
          </span>{" "}
          <span className="intro-line">
            <span>
              senior <br className="sm:hidden" />
              <i>full-stack</i>
            </span>
          </span>{" "}
          <span className="intro-line">
            <span>engineer</span>
          </span>
        </h1>
        <div className="intro-about">
          <div className="flex items-center gap-4">
            <Image src={site.photo} alt="" width={160} height={160} priority className="intro-photo" />
            <p className="text-base leading-snug">
              <span className="block text-xl font-semibold tracking-[-0.02em]">{site.yearsOfWork}</span>
              {site.location}
              <span className="block">Open to roles and freelance projects</span>
            </p>
          </div>
          <p className="mt-4">
            I build SaaS platforms, marketplaces, AI agents and 3D web apps, from the database to
            the interface.
          </p>
        </div>
      </div>
    </section>
  );
}
