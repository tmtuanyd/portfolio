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

export function SmoothScroll() {
  const isCovered = useOpenProject() !== null;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const instance = new Lenis({ lerp: 0.1, anchors: true, autoRaf: true });
    lenis = instance;
    const stopFloating = floatPage();
    return () => {
      stopFloating();
      instance.destroy();
      if (lenis === instance) lenis = null;
    };
  }, []);

  useEffect(() => {
    if (isCovered) lenis?.stop();
    else lenis?.start();
  }, [isCovered]);

  return null;
}
