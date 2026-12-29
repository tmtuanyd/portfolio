"use client";

import { useEffect, useRef, useState } from "react";

/** Visitors who asked for less motion or less data keep the still picture. */
export function wantsClips() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !connection?.saveData;
}

/** The product in use, lying over its picture; it shows once the first frame is there. */
export function ProjectClip({ src, isPaused }: { src: string; isPaused: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [isShown, setIsShown] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    // React does not write this attribute, and browsers only start silent videos on their own.
    element.muted = true;
    if (isPaused) element.pause();
    // Refused or interrupted: the picture is still there.
    else element.play().catch(() => {});
  }, [isPaused]);

  return (
    <video
      ref={video}
      src={src}
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
      tabIndex={-1}
      onPlaying={() => setIsShown(true)}
      className="project-clip"
      data-shown={isShown}
    />
  );
}
