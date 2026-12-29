"use client";

import { useEffect, useRef } from "react";
import { skipOpening } from "./opening";
import { createWaves } from "./waves";

const PAPER = [0.957, 0.949, 0.925] as const;
const TONES = {
  /** From the first screen into the paper. */
  opening: { back: [0.914, 0.898, 0.855], front: PAPER },
  /** From the paper into the dark close. */
  closing: { back: PAPER, front: [0.055, 0.055, 0.051] },
} as const;

/** Moving sheets of colour; the skateboard rolls down one of them. */
export function WaveSheets({ tone, className }: { tone: keyof typeof TONES; className: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvas.current) return;
    const isStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const opens = tone === "opening";
    const stop = createWaves({ canvas: canvas.current, isStill, opens, ...TONES[tone] });
    if (!stop && opens) skipOpening();
    return stop ?? undefined;
  }, [tone]);

  return <canvas ref={canvas} aria-hidden data-rail="wave" className={className} />;
}
