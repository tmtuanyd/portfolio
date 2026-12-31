"use client";

import Image from "next/image";
import { ContactBar, EmailButton, WhatsAppButton } from "@/components/ContactBar";
import { ProjectClip, wantsClips } from "@/components/ProjectClip";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { liftBoard } from "@/components/board/BoardLayer";
import { stackAreas, type Project, type StackArea } from "@/data/site";
import { closeProject, openProject, takeOrigin, useOpenProject } from "@/lib/project-choice";
import { allProjects, isPersonal, nameOf } from "@/lib/projects";

/** The project's colour opens like a circle from where it was picked. */
function openFrom(dialog: HTMLDialogElement, from: DOMRect) {
  const x = from.left + from.width / 2;
  const y = from.top + from.height / 2;
  const reach = Math.hypot(window.innerWidth, window.innerHeight);
  const start = Math.min(from.width, from.height) / 2;
  dialog.animate(
    { clipPath: [`circle(${start}px at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
    { duration: 700, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
  );
}

function neighbour(project: Project, offset: 1 | -1) {
  const count = allProjects.length;
  return allProjects[(allProjects.indexOf(project) + offset + count) % count];
}

const colorsOf = ({ color }: Project) =>
  ({ "--project-bg": color.bg, "--project-ink": color.ink }) as CSSProperties;

/** The name fills its column, whatever its length. */
const lettersOf = (project: Project) =>
  ({ "--letters": Math.max(7, nameOf(project).length) }) as CSSProperties;

const areasOf = ({ stack }: Project) =>
  (Object.keys(stackAreas) as StackArea[]).flatMap((area) => {
    const tools = stack[area];
    return tools ? [[area, tools] as const] : [];
  });

const dockButton = "grid size-11 cursor-pointer place-items-center rounded-full transition-colors hover:bg-white/16";

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d={path} />
    </svg>
  );
}

/** Two sheets of water that drift for ever; they repeat after half their width. */
function Waves({ className }: { className: string }) {
  const sheet =
    "M0 62C240 14 480 14 720 62S1200 110 1440 62 1920 14 2160 62 2640 110 2880 62V160H0Z";
  return (
    <span aria-hidden className={`project-waves ${className}`}>
      <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
        <path d={sheet} />
      </svg>
      <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
        <path d={sheet} />
      </svg>
    </span>
  );
}

/** The picture, and over it the product in use, with a button to stop it. */
function Picture({ image, video }: { image: NonNullable<Project["image"]>; video: string | undefined }) {
  const [isPaused, setIsPaused] = useState(false);
  // Only an open project is drawn, and that never happens on the server.
  const [plays] = useState(wantsClips);

  return (
    <div data-rail="start" className="project-picture lg:col-span-7">
      <div className="project-shot">
        <Image src={image.src} alt={image.alt} width={1440} height={900} priority sizes="(min-width: 64rem) 58vw, 92vw" />
        {video && plays && <ProjectClip src={video} isPaused={isPaused} />}
      </div>
      {video && plays && (
        <button
          type="button"
          onClick={() => setIsPaused((was) => !was)}
          aria-label={isPaused ? "Play the video" : "Pause the video"}
          className="bar absolute right-3 bottom-3 grid size-11 cursor-pointer place-items-center rounded-full"
        >
          <Icon path={isPaused ? "M8 5l11 7-11 7z" : "M9 5v14M15 5v14"} />
        </button>
      )}
    </div>
  );
}

/** Everything worth knowing at a glance: what it is, for whom, how it looks and where to open it. */
function Overview({ project }: { project: Project }) {
  return (
    <div className="project-overview">
      <div className="project-page-width grid items-center gap-x-14 gap-y-9 pt-12 pb-32 md:pt-16 lg:min-h-svh lg:grid-cols-12 lg:pb-44">
        <div className="project-text lg:col-span-5">
          <p className="text-lg leading-snug">
            {project.category}
            <span className="block">{isPersonal(project) ? "Personal project" : project.client}</span>
          </p>
          <h2
            id="project-title"
            tabIndex={-1}
            aria-label={project.title}
            className="project-name project-title mt-4 outline-none!"
            style={lettersOf(project)}
          >
            <span>{nameOf(project)}</span>
          </h2>
          <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-pretty md:text-xl">{project.summary}</p>
          {project.links.length > 0 && (
            <p className="mt-8 flex flex-wrap gap-2.5">
              {project.links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`project-link ${index === 0 ? "project-link-main" : ""}`}
                >
                  {link.label}
                </a>
              ))}
            </p>
          )}
          {project.status && <p className="mt-8 text-lg">{project.status}.</p>}
        </div>
        {project.image && (
          <Picture image={project.image} video={project.video} />
        )}
      </div>
      <Waves className="project-waves-paper" />
    </div>
  );
}

function Details({ project }: { project: Project }) {
  return (
    <div className="paper">
      <div className="project-page-width space-y-24 pt-24 pb-28 md:space-y-32 md:pt-32 md:pb-[calc(8vw+4rem)] 2xl:pb-52">
        <section data-rail="aside" className="grid gap-x-14 gap-y-6 border-t-2 border-ink pt-7 md:pt-9 lg:grid-cols-12">
          <h3 className="floats project-heading lg:col-span-4">{isPersonal(project) ? "What it does" : "What I did"}</h3>
          <ul className="lg:col-span-8">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="floats border-t border-line-strong py-6 text-lg leading-relaxed text-pretty first:border-t-0 first:pt-0 md:py-7 md:text-2xl md:leading-normal"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>
        {project.tryIt && (
          <section data-rail="aside" className="grid gap-x-14 gap-y-6 border-t-2 border-ink pt-7 md:pt-9 lg:grid-cols-12">
            <h3 className="floats project-heading lg:col-span-4">Try it</h3>
            <p className="floats max-w-[60ch] text-lg leading-relaxed text-pretty md:text-xl lg:col-span-8">{project.tryIt}</p>
          </section>
        )}
        <section data-rail="aside" className="grid gap-x-14 gap-y-6 border-t-2 border-ink pt-7 md:pt-9 lg:grid-cols-12">
          <h3 className="floats project-heading lg:col-span-4">Built with</h3>
          <dl className="lg:col-span-8">
            {areasOf(project).map(([area, tools]) => (
              <div key={area} className="floats project-tools">
                <dt className="text-ink-soft">{stackAreas[area]}</dt>
                <dd>{tools.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}

function NextProject({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <button type="button" onClick={onOpen} className="project-next" style={colorsOf(project)}>
      <Waves className="project-waves-next" />
      <span className="project-page-width grid items-end overflow-hidden gap-x-14 gap-y-8 pt-14 md:grid-cols-12 md:pt-20">
        <span className="block pb-4 md:col-span-6 md:pb-28">
          <span className="block text-lg">Next project</span>
          <span className="project-name mt-3 block" style={lettersOf(project)}>
            {nameOf(project)}
          </span>
        </span>
        {project.image && (
          <span data-rail="end" className="project-next-picture md:col-span-6">
            <Image src={project.image.src} alt="" width={960} height={600} sizes="(min-width: 48rem) 48vw, 92vw" />
          </span>
        )}
      </span>
    </button>
  );
}

export function ProjectDialog() {
  const project = useOpenProject();
  const dialog = useRef<HTMLDialogElement>(null);
  const cover = useRef<HTMLDivElement>(null);
  const isOpen = project !== null;

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (!isOpen) {
      element.close();
      liftBoard(false);
      return;
    }
    if (!element.open) element.showModal();
    liftBoard(true);
    const from = takeOrigin();
    const isStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (from && !isStill) openFrom(element, from);
  }, [isOpen]);

  useEffect(() => {
    dialog.current?.scrollTo({ top: 0 });
    // Reading starts at the title; the browser would pick the first link, or nothing after a change.
    dialog.current?.querySelector<HTMLElement>("#project-title")?.focus({ preventScroll: true });
    for (const wave of cover.current?.getAnimations() ?? []) wave.cancel();
  }, [project]);

  /** A wave in the other project's colour comes up over this one, and that project lies behind it. */
  const goTo = (target: Project) => {
    const wave = cover.current;
    if (!wave || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      openProject(target.slug, null);
      return;
    }
    if (wave.getAnimations().length > 0) return;
    wave.style.setProperty("--project-bg", target.color.bg);
    const rise = wave.animate(
      { transform: ["translateY(calc(100% + 8rem))", "translateY(0)"], visibility: ["visible", "visible"] },
      { duration: 560, easing: "cubic-bezier(0.45, 0, 0.15, 1)", fill: "forwards" },
    );
    rise.onfinish = () => {
      // Closed in the meantime: nothing to go on to.
      if (dialog.current?.open) openProject(target.slug, null);
    };
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (!project) return;
    if (event.key === "ArrowRight") goTo(neighbour(project, 1));
    if (event.key === "ArrowLeft") goTo(neighbour(project, -1));
  };

  return (
    <dialog
      ref={dialog}
      data-lenis-prevent
      aria-labelledby="project-title"
      onClose={closeProject}
      onKeyDown={onKeyDown}
      className="paper project-dialog m-0 h-dvh max-h-none w-screen max-w-none overflow-x-hidden overscroll-contain"
    >
      {project && (
        <div key={project.slug} data-project className="project-color" style={colorsOf(project)}>
          <Overview project={project} />
          <Details project={project} />
          <NextProject project={neighbour(project, 1)} onOpen={() => goTo(neighbour(project, 1))} />
          <div className="project-dock bar">
            <button
              type="button"
              aria-label={`Previous project: ${neighbour(project, -1).title}`}
              onClick={() => goTo(neighbour(project, -1))}
              className={dockButton}
            >
              <Icon path="M20 12H5m6-7-7 7 7 7" />
            </button>
            <button
              type="button"
              aria-label={`Next project: ${neighbour(project, 1).title}`}
              onClick={() => goTo(neighbour(project, 1))}
              className={dockButton}
            >
              <Icon path="M4 12h15m-6-7 7 7-7 7" />
            </button>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="ml-1 h-11 cursor-pointer rounded-full bg-[#f6f5f1] px-5 font-medium text-[#121210] transition-opacity hover:opacity-85"
            >
              Close
            </button>
            {/* The whole bar has its own corner on wide windows. */}
            <span className="ml-1 flex lg:hidden">
              <EmailButton hasLabel={false} />
              <WhatsAppButton hasLabel={false} />
            </span>
          </div>
          <div className="hidden lg:contents">
            <ContactBar />
          </div>
        </div>
      )}
      <div ref={cover} aria-hidden className="project-cover">
        <Waves className="project-waves-cover" />
      </div>
    </dialog>
  );
}
