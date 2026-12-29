/**
 * The opening, whenever the page is loaded at its top: a wave comes in from the right until it fills
 * the window, the skateboard jumps across it, and the water runs back and
 * leaves the name. Times are in seconds.
 */

/** Visitors on a slow connection get the name at once instead of a late show, in ms after the page appeared. */
const LATEST_START = 1800;
const LENGTH = 2.6;
/** How much faster the rest goes once the visitor scrolls, taps or types. */
const HURRIED = 4;

/** Corners of the cut along the crest. */
const CUTS = 24;

/** The sheet in front is the paper of the page and stays where it is. */
const PAPER_SHEET = 6;

/** Runs before the first paint, so that the name does not show and then vanish. */
export const OPENING_SCRIPT = `(() => {
  try {
    if (location.hash || location.search.includes("project=")) return;
    if (performance.getEntriesByType("navigation")[0]?.type === "back_forward") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || document.hidden) return;
    const intro = document.currentScript.parentElement;
    intro.dataset.opening = "wait";
    intro.dataset.waitsSince = performance.now();
  } catch {}
})()`;

type Clock = { passed: number; since: number; rate: number };

let clock: Clock | null = null;
let section: HTMLElement | null = null;

const ease = (value: number) => {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
};

/** Seconds into the opening; null when it is not running. */
export function openingTime(now: number) {
  if (!clock) return null;
  return clock.passed + (Math.max(0, now - clock.since) / 1000) * clock.rate;
}

/** How far a sheet has come up, from 0 to 1. The back ones come first and leave last, so all colours show. */
export function floodOf(sheet: number, seconds: number | null) {
  if (seconds === null || sheet === PAPER_SHEET) return 0;
  const comes = ease((seconds - sheet * 0.05) / 0.75);
  const goes = ease((seconds - 0.95 - (PAPER_SHEET - 1 - sheet) * 0.07) / 1.2);
  return comes * (1 - goes);
}

function hurry() {
  const now = performance.now();
  const passed = openingTime(now);
  if (passed === null) return;
  clock = { passed, since: now, rate: HURRIED };
  for (const animation of section?.getAnimations({ subtree: true }) ?? []) animation.finish();
}

const HURRY_EVENTS = ["wheel", "touchstart", "pointerdown", "keydown"] as const;

function stopListening() {
  for (const name of HURRY_EVENTS) window.removeEventListener(name, hurry);
}

/** Call when waves and board are drawn. Starts only if the page was made ready for it and it is not too late. */
export function startOpening() {
  section = document.querySelector<HTMLElement>('[data-opening="wait"]');
  if (!section) return;
  const now = performance.now();
  const waited = now - Number(section.dataset.waitsSince);
  if (waited > LATEST_START || document.hidden || window.scrollY > 0) {
    section.dataset.opening = "skip";
    return;
  }
  section.dataset.opening = "run";
  clock = { passed: 0, since: now, rate: 1 };
  for (const name of HURRY_EVENTS) window.addEventListener(name, hurry, { passive: true });
}

/** Without waves there is nothing to open with. */
export function skipOpening() {
  const waiting = document.querySelector<HTMLElement>('[data-opening="wait"]');
  if (waiting) waiting.dataset.opening = "skip";
}

/**
 * The words lie on the water, so they are cut off along the crest while it runs back.
 * Towards the end the cut goes on down, to where the words lie over the waves for good.
 * The waves call this with every frame.
 */
export function uncoverWords(seconds: number, crestAt: (x: number) => number) {
  const words = section?.querySelector<HTMLElement>(".intro-words");
  if (!section || !words) return;
  if (seconds >= LENGTH) {
    clock = null;
    stopListening();
    section.dataset.opening = "done";
    words.style.clipPath = "";
    return;
  }
  const box = words.getBoundingClientRect();
  const below = ease((seconds - 1.9) / (LENGTH - 1.9)) * window.innerHeight * 0.6;
  const edge = Array.from({ length: CUTS + 1 }, (_, i) => {
    const x = (box.width * (CUTS - i)) / CUTS;
    return `${x.toFixed(1)}px ${(crestAt(box.left + x) - box.top + below).toFixed(1)}px`;
  });
  words.style.clipPath = `polygon(0 -100vh, 100% -100vh, ${edge.join(", ")})`;
}
