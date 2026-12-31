const sections = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 flex justify-center px-3 md:top-4 md:px-6 lg:justify-start min-[87.5rem]:justify-center">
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
    </header>
  );
}
