import { site } from "@/data/site";

const sections = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const socials = [
  {
    label: "GitHub",
    href: site.social.github,
    path: "M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6a4.7 4.7 0 0 1 1.3-3.2c-.2-.3-.6-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2a4.7 4.7 0 0 1 1.3 3.2c0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z",
  },
  {
    label: "LinkedIn",
    href: site.social.linkedin,
    path: "M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zm1.8 13.1H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z",
  },
];

export function SiteHeader() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 flex justify-center px-3 md:top-4 md:px-6 lg:justify-start xl:justify-center">
      <nav aria-label="Page sections" className="bar pointer-events-auto rounded-full p-1">
        <ul className="flex">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="flex h-10 items-center rounded-full px-3.5 text-[15px] font-medium transition-colors hover:bg-white/16 sm:px-4.5"
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="bar pointer-events-auto absolute right-6 hidden rounded-full p-1 md:flex">
        {socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            title={social.label}
            className="grid size-10 place-items-center rounded-full transition-colors hover:bg-white/16"
          >
            <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden>
              <path d={social.path} />
            </svg>
          </a>
        ))}
        <a href={site.cvPdf} download className="hidden h-10 items-center rounded-full px-3 text-[15px] font-medium transition-colors hover:bg-white/16 lg:flex">
          Download CV
        </a>
        <a href="#contact" className="ml-2 hidden h-10 items-center rounded-full bg-[#f6f5f1] px-4 text-[15px] font-medium text-[#121210] transition-opacity hover:opacity-85 lg:flex">
          Get in touch
        </a>
      </div>
    </header>
  );
}
