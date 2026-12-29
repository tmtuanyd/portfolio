"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { useOpenProject } from "@/lib/project-choice";
import { floatPage } from "@/lib/surf";

let lenis: Lenis | null = null;

/** Glides to a place on the page; jumps there for visitors who asked for less motion. */
export function glideTo(top: number) {
  if (lenis) lenis.scrollTo(top, { duration: 0.9 });
  else window.scrollTo({ top });
}

/** Room for the bar at the top, in CSS pixels. */
const BAR_HEIGHT = 80;

/** Links to a section only scroll there; the address stays as it is, so a reload starts at the top. */
function goToSection(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
  const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  const section = link && document.getElementById(link.hash.slice(1));
  if (!section) return;
  event.preventDefault();
  glideTo(window.scrollY + section.getBoundingClientRect().top - BAR_HEIGHT);
  // The keyboard goes on from there too.
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
}

export function SmoothScroll() {
  const isCovered = useOpenProject() !== null;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const instance = new Lenis({ lerp: 0.1, autoRaf: true });
    lenis = instance;
    const stopFloating = floatPage();
    return () => {
      stopFloating();
      instance.destroy();
      if (lenis === instance) lenis = null;
    };
  }, []);

  useEffect(() => {
    document.addEventListener("click", goToSection);
    // From another page the section comes in the address; once there, it is taken out again.
    const cleaning = window.setTimeout(() => {
      const { hash, pathname, search } = window.location;
      if (hash) window.history.replaceState(null, "", pathname + search);
    }, 1000);
    return () => {
      document.removeEventListener("click", goToSection);
      window.clearTimeout(cleaning);
    };
  }, []);

  useEffect(() => {
    if (isCovered) lenis?.stop();
    else lenis?.start();
  }, [isCovered]);

  return null;
}
