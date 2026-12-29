"use client";

import { useSyncExternalStore } from "react";
import { allProjects } from "@/lib/projects";

// The open project lives in the address (?project=overhead), so a link can open on it.
const PARAM = "project";
const CHANGE_EVENT = "projectchange";

/** Where on the screen the visitor picked the project; the picture flies in from there. */
let origin: DOMRect | null = null;

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("popstate", onChange);
  };
}

function write(slug: string | null) {
  const url = new URL(window.location.href);
  if (slug) url.searchParams.set(PARAM, slug);
  else url.searchParams.delete(PARAM);
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function openProject(slug: string, from: DOMRect | null) {
  origin = from;
  write(slug);
}

export function closeProject() {
  write(null);
}

/** Hands the origin over once, so moving on to the next project does not fly again. */
export function takeOrigin() {
  const taken = origin;
  origin = null;
  return taken;
}

export function useOpenProject() {
  const slug = useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get(PARAM),
    () => null,
  );
  return allProjects.find((project) => project.slug === slug) ?? null;
}
