"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { site, type Project } from "@/data/site";

const groups: readonly {
  title: string;
  note: string;
  projects: readonly Project[];
}[] = [
  {
    title: "Client work",
    note: "Products I worked on for companies in Australia, New Zealand, Europe, the US and Vietnam.",
    projects: [...site.featured, ...site.moreProjects, ...site.otherClientWork],
  },
  {
    title: "Personal projects",
    note: "My own, not for clients. All have a live demo, and most have public code.",
    projects: site.personal,
  },
];

const projects = groups.flatMap((group) => group.projects);

// The chosen project lives in the address (?project=overhead), so a link can open on it.
const PARAM = "project";
const CHANGE_EVENT = "projectchange";
const WIDE = "(min-width: 64rem)";

function subscribeToChoice(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("popstate", onChange);
  };
}

function readChoice() {
  return new URLSearchParams(window.location.search).get(PARAM);
}

function writeChoice(slug: string | null) {
  const url = new URL(window.location.href);
  if (slug) url.searchParams.set(PARAM, slug);
  else url.searchParams.delete(PARAM);
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribeToWidth(onChange: () => void) {
  const media = window.matchMedia(WIDE);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function Details({ project, headingId }: { project: Project; headingId?: string }) {
  const { bg, ink } = project.color;
  return (
    <div>
      <h2 id={headingId} className="text-3xl leading-tight font-semibold tracking-tight xl:text-4xl">
        {project.title}
      </h2>
      <p className="mt-1.5 text-sm font-medium">{project.category}</p>
      <p className="mt-0.5 text-sm">{project.client}</p>
      <p className="mt-3 leading-relaxed text-pretty lg:leading-normal">{project.summary}</p>
      <ul className="mt-3 list-disc space-y-1 pl-4 text-sm leading-relaxed lg:leading-normal">
        {project.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {project.tryIt && (
        <p className="mt-3 text-sm leading-relaxed text-pretty lg:leading-normal">
          <span className="font-semibold">Try it.</span> {project.tryIt}
        </p>
      )}
      <p className="mt-3 text-sm">
        <span className="font-semibold">Built with</span> {project.stack.join(", ")}
      </p>
      {project.links.length > 0 && (
        <p className="mt-4 flex flex-wrap gap-3">
          {project.links.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              style={index === 0 ? { background: ink, color: bg } : { borderColor: ink }}
              className="inline-flex h-10 items-center rounded-lg border border-transparent px-4 text-sm font-semibold underline-offset-4 hover:underline"
            >
              {link.label}
            </a>
          ))}
        </p>
      )}
      {project.status && <p className="mt-5 text-sm">{project.status}.</p>}
    </div>
  );
}

function Screenshot({ project, sizes, eager }: { project: Project; sizes: string; eager?: boolean }) {
  if (!project.image) {
    return (
      <div
        aria-hidden="true"
        className="flex aspect-[16/10] w-full items-center justify-center rounded-lg border border-current/25 p-6 text-center text-3xl font-semibold tracking-tight text-balance lg:text-5xl"
      >
        {project.shortTitle ?? project.title}
      </div>
    );
  }
  return (
    <Image
      src={project.image.src}
      alt={project.image.alt}
      width={1440}
      height={900}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      className="block h-auto w-full rounded-lg"
    />
  );
}

function thumbnailRing(isCurrent: boolean) {
  return isCurrent
    ? "ring-2 ring-ink ring-offset-2 ring-offset-bg"
    : "ring-1 ring-line-strong group-hover:ring-2 group-hover:ring-ink-faint";
}

export function ProjectBoard() {
  const choice = useSyncExternalStore(subscribeToChoice, readChoice, () => null);
  const isWide = useSyncExternalStore(
    subscribeToWidth,
    () => window.matchMedia(WIDE).matches,
    () => true,
  );
  const chosen = projects.find((project) => project.slug === choice);
  const current = chosen ?? projects[0];

  // Screenshots pointed at or shown so far stay mounted, so switching does not flash.
  const [loaded, setLoaded] = useState<readonly string[]>([]);
  const preload = (slug: string) =>
    setLoaded((slugs) => (slugs.includes(slug) ? slugs : [...slugs, slug]));

  const dialog = useRef<HTMLDialogElement>(null);
  const isDialogOpen = Boolean(chosen) && !isWide;
  useEffect(() => {
    if (isDialogOpen) {
      if (!dialog.current?.open) dialog.current?.showModal();
    } else {
      dialog.current?.close();
    }
  }, [isDialogOpen]);

  return (
    <section id="work" aria-label="Work">
      <div
        id="project-stage"
        style={{ background: current.color.bg, color: current.color.ink }}
        className="project-color hidden transition-colors duration-300 motion-reduce:transition-none lg:block"
      >
        <div className="mx-auto grid max-w-[88rem] grid-cols-12 items-center gap-10 px-10 py-5 xl:gap-12">
          <div className="col-span-6 grid">
            {projects
              .filter((project) => project === current || loaded.includes(project.slug))
              .map((project) => (
                <div
                  key={project.slug}
                  className={`[grid-area:1/1] ${project === current ? "" : "invisible"}`}
                >
                  <Screenshot project={project} sizes="(min-width: 88rem) 640px, 50vw" eager />
                </div>
              ))}
          </div>
          {/* Every text sits in the same cell, so the stage keeps the height of the longest one. */}
          <div className="col-span-6 grid items-center">
            {projects.map((project) => (
              <div
                key={project.slug}
                className={`[grid-area:1/1] ${project === current ? "" : "invisible"}`}
              >
                <Details project={project} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="sr-only" role="status">
        {chosen && isWide ? `Showing ${chosen.title}` : ""}
      </p>

      <div className="mx-auto grid max-w-[88rem] gap-12 px-5 pt-2 md:px-10 lg:gap-5 lg:pt-5">
        {groups.map((group) => (
          <div key={group.title}>
            <div className="lg:flex lg:items-baseline lg:gap-4">
              <h2 className="text-lg font-semibold tracking-tight text-ink">{group.title}</h2>
              <p className="mt-0.5 text-sm text-ink-soft lg:mt-0">{group.note}</p>
            </div>
            <ul className="mt-3 grid grid-cols-3 gap-x-3 gap-y-4 sm:grid-cols-5 lg:grid-cols-8 lg:gap-y-3 xl:grid-cols-13">
              {group.projects.map((project) => {
                const isCurrent = isWide && project === current;
                return (
                  <li key={project.slug}>
                    <button
                      type="button"
                      aria-pressed={isWide ? isCurrent : undefined}
                      aria-haspopup={isWide ? undefined : "dialog"}
                      onClick={() => {
                        preload(project.slug);
                        writeChoice(project.slug);
                      }}
                      onPointerEnter={() => isWide && preload(project.slug)}
                      onFocus={() => isWide && preload(project.slug)}
                      className="group block w-full cursor-pointer rounded-md text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      {project.image ? (
                        <Image
                          src={project.image.src}
                          alt=""
                          width={1440}
                          height={900}
                          sizes="(min-width: 64rem) 120px, (min-width: 40rem) 20vw, 33vw"
                          className={`block aspect-[16/10] h-auto w-full rounded-md object-cover ${thumbnailRing(isCurrent)}`}
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          style={{ background: project.color.bg, color: project.color.ink }}
                          className={`flex aspect-[16/10] w-full items-center justify-center rounded-md text-2xl font-semibold ${thumbnailRing(isCurrent)}`}
                        >
                          {project.title[0]}
                        </span>
                      )}
                      <span
                        className={`mt-1.5 block text-[13px] leading-tight ${
                          isCurrent ? "font-semibold text-ink" : "text-ink-soft group-hover:text-ink"
                        }`}
                      >
                        {project.shortTitle ?? project.title}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="project-dialog-title"
        onClose={() => {
          // Also fires when the window grows past the breakpoint; the choice then moves to the stage.
          if (!window.matchMedia(WIDE).matches) writeChoice(null);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        style={{ background: current.color.bg, color: current.color.ink }}
        className="project-dialog project-color m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-xl overscroll-contain rounded-xl"
      >
        {isDialogOpen && (
          <div className="p-4">
            <div className="flex justify-end pb-3">
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="-mr-2 h-10 px-3 text-sm font-semibold"
              >
                Close
              </button>
            </div>
            <Screenshot project={current} sizes="(min-width: 40rem) 540px, 90vw" eager />
            <div className="px-1 pt-5 pb-3">
              <Details project={current} headingId="project-dialog-title" />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
