"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { ProjectClip, wantsClips } from "@/components/ProjectClip";
import { rideAcross } from "@/components/board/ride";
import type { Project } from "@/data/site";
import { glideTo } from "@/components/SmoothScroll";
import { openProject } from "@/lib/project-choice";
import { nameOf } from "@/lib/projects";

/** Two large cards, then three in a row; the rest comes on request. Below that width all are alike, two in a row. */
const LARGE = 2;
const SHOWN_AT_FIRST = 6;
/** Two large ones and one row of three; the sixth is there to fill the last row of two. */
const SHOWN_AT_FIRST_WIDE = 5;

type ProjectGroupProps = {
  id: string;
  title: string;
  note: string;
  showsClient: boolean;
  projects: readonly Project[];
};

function Card({ project, isLarge, showsClient }: { project: Project; isLarge: boolean; showsClient: boolean }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={(event) => {
        setIsPlaying(false);
        openProject(project.slug, event.currentTarget.getBoundingClientRect());
      }}
      // A finger that passes by asks for nothing; on phones the clip plays in the open project.
      onPointerEnter={(event) => setIsPlaying(event.pointerType === "mouse" && wantsClips())}
      onPointerLeave={() => setIsPlaying(false)}
      className="project-card project-color"
      style={{ "--card-bg": project.color.bg, "--card-ink": project.color.ink } as CSSProperties}
    >
      <span className="project-card-text block px-6 pt-6 md:px-7 md:pt-7">
        <span
          className={`project-card-name block leading-none font-medium tracking-[-0.045em] ${isLarge ? "text-4xl md:text-6xl" : "text-4xl"}`}
        >
          {nameOf(project)}
        </span>
        <span className="mt-3 block leading-snug">
          {project.category}
          {showsClient && <span className="project-card-client block text-[15px]">{project.client}</span>}
        </span>
      </span>
      <span className="project-card-picture">
        {project.image && (
          <span className="project-shot">
            <Image
              src={project.image.src}
              alt=""
              width={960}
              height={600}
              sizes={isLarge ? "(min-width: 64rem) 46vw, 46vw" : "(min-width: 64rem) 30vw, 46vw"}
            />
            {project.video && isPlaying && <ProjectClip src={project.video} isPaused={false} />}
          </span>
        )}
      </span>
    </button>
  );
}

export function ProjectGroup({ id, title, note, showsClient, projects }: ProjectGroupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [first, ...rest] = title.split(" ");

  const cardsInSight = () =>
    ([...(list.current?.children ?? [])] as HTMLElement[]).filter((item) => item.offsetParent !== null);

  const showAll = () => {
    const shownBefore = cardsInSight().length;
    flushSync(() => setIsOpen(true));
    const items = cardsInSight().slice(shownBefore);
    const [firstNew] = items;
    if (!firstNew) return;
    // Reading goes on at the first new card.
    firstNew.querySelector("button")?.focus({ preventScroll: true });
    const landsAt = window.innerHeight * 0.34;
    glideTo(window.scrollY + firstNew.getBoundingClientRect().top - landsAt);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) rideAcross(items, landsAt);
  };

  const showFewer = () => {
    flushSync(() => setIsOpen(false));
    const button = toggle.current;
    if (!button) return;
    button.focus({ preventScroll: true });
    // The page is shorter now: stay with the group instead of landing in the next one.
    window.scrollTo({ top: window.scrollY + button.getBoundingClientRect().top - window.innerHeight * 0.7, behavior: "instant" });
  };

  return (
    <section aria-labelledby={id}>
      <div className="floats flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
        <h2 id={id} className="section-title">
          {first} <i>{rest.join(" ")}</i>
        </h2>
        <p className="max-w-sm pb-1 text-lg leading-snug text-ink-soft">{note}</p>
      </div>
      <ul ref={list} data-rail="cards" className="mt-24 grid grid-cols-2 gap-3 md:mt-32 md:grid-cols-6 md:gap-5">
        {(isOpen ? projects : projects.slice(0, SHOWN_AT_FIRST)).map((project, index) => (
          <li
            key={project.slug}
            className={`md:col-span-3 ${index < LARGE ? "" : "lg:col-span-2"} ${isOpen || index < SHOWN_AT_FIRST_WIDE ? "" : "lg:hidden"}`}
          >
            <Card project={project} isLarge={index < LARGE} showsClient={showsClient} />
          </li>
        ))}
      </ul>
      <button
        ref={toggle}
        type="button"
        onClick={isOpen ? showFewer : showAll}
        className="bar mx-auto mt-10 block h-13 cursor-pointer rounded-full px-7 text-lg font-medium"
      >
        {isOpen ? "Show fewer" : `Show all ${projects.length}`}
      </button>
    </section>
  );
}
