"use client";

import { useEffect, useRef } from "react";
import { startOpening } from "@/components/intro/opening";
import { readScrolledPage } from "./page";
import { boardLength } from "./rails";
import { doTrick, readPose } from "./ride";

/** An open project covers everything else, so the board has to be lifted above it. */
export function liftBoard(isLifted: boolean) {
  const layer = document.querySelector<HTMLElement>("[data-board-layer]");
  // Where the browser does not know popovers, the board waits behind the project.
  if (!layer || !("showPopover" in layer)) return;
  layer.popover = isLifted ? "manual" : null;
  if (isLifted) layer.showPopover();
}

/** A skateboard that goes down the whole page with the scroll; it rolls on the elements marked with data-rail. */
export function BoardLayer() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const handle = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isGone = false;
    let stop: (() => void) | null = null;
    // All it does is move, so visitors who asked for less motion get the page without it.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    async function start() {
      const serif = getComputedStyle(document.documentElement).getPropertyValue("--font-instrument") || "serif";
      const [{ createBoard }] = await Promise.all([
        import("./scene"),
        // The name on the board is drawn once, so its font must be there first.
        document.fonts.load(`italic 640px ${serif}`, "Tuan").catch(() => []),
      ]);
      if (isGone || !canvas.current) return;
      stop = createBoard({
        canvas: canvas.current,
        serif,
        readLongest: boardLength,
        readPose: (now) => readPose(readScrolledPage(), now),
        onMoved: (box) => {
          if (!handle.current) return;
          handle.current.style.display = box ? "block" : "none";
          if (!box) return;
          handle.current.style.width = `${box.width}px`;
          handle.current.style.height = `${box.height}px`;
          handle.current.style.transform = `translate(${box.x}px, ${box.y}px)`;
        },
      });
    }

    // Without WebGL the page is simply there without the board.
    start()
      .catch(() => {})
      // A frame later the first drawing is done, and nothing holds the wave up.
      .then(() => requestAnimationFrame(() => requestAnimationFrame(startOpening)));
    return () => {
      isGone = true;
      stop?.();
    };
  }, []);

  return (
    <div
      aria-hidden
      data-board-layer
      className="pointer-events-none fixed inset-0 z-30 m-0 h-full w-full overflow-hidden border-0 bg-transparent p-0"
    >
      <canvas ref={canvas} className="invisible absolute top-0 left-0 origin-top-left" />
      <div
        ref={handle}
        data-board-hand
        className="pointer-events-auto absolute top-0 left-0 hidden cursor-pointer touch-pan-y"
        onClick={doTrick}
      />
    </div>
  );
}
