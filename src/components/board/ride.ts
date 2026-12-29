import type { ScrolledPage } from "./page";
import { boardLength, readRails, WAVE_SHEET, type Rail } from "./rails";
import { openingTime } from "@/components/intro/opening";
import { waveAt } from "@/components/intro/waves";
import type { BoardPose } from "./scene";

const TRICK_MS = 760;
/** One run across a row of new cards, after the page has begun to glide there. */
const RUN_MS = 1100;
const START_MS = 380;
/** From one way of moving to another. */
const BLEND_MS = 620;
/** How far up the window a line may carry the board before it jumps to the next one. */
const RIDES_FOR = 0.34;

type Ride = { rows: readonly (readonly HTMLElement[])[]; startedAt: number };

let ride: Ride | null = null;
let trickAt: number | null = null;
let shown: BoardPose | null = null;
let shownRoot: HTMLElement | null = null;
let blend: { from: BoardPose; startedAt: number } | null = null;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (from: number, to: number, share: number) => from + (to - from) * share;

/** A kickflip: up, once around its long axis, and down on its wheels. */
function kickflip(share: number, height: number) {
  const t = clamp(share);
  return {
    lift: 4 * height * t * (1 - t),
    flip: smooth(clamp((t - 0.12) / 0.7)) * Math.PI * 2,
    pitch: Math.sin(t * Math.PI * 2) * 0.32 * (1 - t * 0.4),
  };
}

const turnOf = (rail: Rail) => (rail.to >= rail.from ? 0 : Math.PI);

function onRail(rail: Rail, share: number): BoardPose {
  const x = mix(rail.from, rail.to, share);
  const { y, slope } = rail.groundAt(x);
  const turn = turnOf(rail);
  return { x, ground: y, length: rail.length, turn, lift: 0, flip: 0, pitch: slope * Math.cos(turn) };
}

/** With the scroll it rolls along one line after the other, and flips over to the next. */
function scrollPose(page: ScrolledPage): BoardPose | null {
  const rails = readRails(page);
  if (rails.length === 0) return null;
  const { scrolled, lowest } = page;
  let index = 0;
  while (index < rails.length - 1 && scrolled >= rails[index + 1].startsAt) index++;
  const rail = rails[index];
  const next = rails[index + 1];
  if (!next) {
    return onRail(rail, smooth(clamp((scrolled - rail.startsAt) / Math.max(1, lowest - rail.startsAt))));
  }
  const gap = next.startsAt - rail.startsAt;
  const share = clamp((scrolled - rail.startsAt) / gap);
  const holds = Math.min(0.8, (window.innerHeight * RIDES_FOR) / gap);
  if (share <= holds) return onRail(rail, share / holds);

  const t = (share - holds) / (1 - holds);
  const from = onRail(rail, 1);
  const to = onRail(next, 0);
  const jump = kickflip(t, mix(from.length, to.length, 0.5) * 0.5);
  return {
    x: mix(from.x, to.x, smooth(t)),
    ground: mix(from.ground, to.ground, smooth(t)),
    length: mix(from.length, to.length, smooth(t)),
    turn: mix(from.turn, to.turn, smooth(clamp((t - 0.1) / 0.8))),
    lift: jump.lift,
    flip: jump.flip,
    pitch: jump.pitch + mix(from.pitch, to.pitch, t),
  };
}

/** From one side of the window to the other, a little beyond both. */
function runX(share: number, isRight: boolean) {
  const over = boardLength() * 0.7;
  const x = -over + clamp(share) * (window.innerWidth + over * 2);
  return isRight ? x : window.innerWidth - x;
}

function ridePose({ rows, startedAt }: Ride, now: number): BoardPose {
  const run = Math.max(0, (now - startedAt - START_MS) / RUN_MS);
  const index = Math.min(rows.length - 1, Math.floor(run));
  const isRight = index % 2 === 0;
  const length = boardLength();
  const share = run - index;
  return {
    x: runX(share, isRight),
    ground: rows[index][0].getBoundingClientRect().top,
    length,
    turn: isRight ? 0 : Math.PI,
    ...kickflip((share - 0.33) / 0.34, length * 0.4),
  };
}

/** Seconds into the opening: it rolls in on the crest, takes off, and lands where the page begins. */
const ROLLS_IN = 0.3;
const TAKES_OFF = 0.95;
const LANDS = 1.95;
let tookOffFrom: number | null = null;

/** Lands on the pose the scroll starts with. Null when the opening is over, or the board has not come in yet. */
function openingPose(seconds: number, wave: HTMLElement, landing: BoardPose): BoardPose | null {
  const width = window.innerWidth;
  const takeOff = width * 0.24;
  if (seconds < TAKES_OFF) {
    const x = mix(-landing.length, takeOff, (seconds - ROLLS_IN) / (TAKES_OFF - ROLLS_IN));
    // One sheet lower than later: the crests stand so high now that the jump would leave the window.
    const ground = waveAt(wave, WAVE_SHEET + 1, x);
    if (!ground) return null;
    tookOffFrom = ground.y;
    return { ...landing, x, ground: ground.y, turn: 0, pitch: ground.slope };
  }
  const t = clamp((seconds - TAKES_OFF) / (LANDS - TAKES_OFF));
  const jump = kickflip(t, window.innerHeight * 0.1);
  return {
    x: mix(takeOff, landing.x, t),
    ground: mix(tookOffFrom ?? landing.ground, landing.ground, t),
    length: landing.length,
    turn: mix(0, landing.turn, smooth(clamp((t - 0.1) / 0.75))),
    lift: jump.lift,
    flip: jump.flip,
    pitch: mix(jump.pitch, landing.pitch, t),
  };
}

function blendFromShown(now: number) {
  if (shown) blend = { from: shown, startedAt: now };
}

export function doTrick() {
  if (ride === null && trickAt === null) trickAt = performance.now();
}

/**
 * The board runs along the upper edges of new cards, and each card stands up
 * just before the wheels reach it. Rows out of sight are left alone.
 */
export function rideAcross(items: readonly HTMLElement[], landsAt: number) {
  const rows: HTMLElement[][] = [];
  for (const item of items) {
    const row = rows.at(-1);
    if (row && Math.abs(row[0].offsetTop - item.offsetTop) < 4) row.push(item);
    else rows.push([item]);
  }
  const [firstRow] = rows;
  if (!firstRow) return;
  const seen = rows.filter(
    (row) => landsAt + row[0].offsetTop - firstRow[0].offsetTop < window.innerHeight * 0.92,
  );
  const now = performance.now();
  trickAt = null;
  blendFromShown(now);
  ride = { rows: seen.slice(0, 3), startedAt: now };

  ride.rows.forEach((row, index) => {
    const isRight = index % 2 === 0;
    for (const item of row) {
      const box = item.getBoundingClientRect();
      const over = boardLength() * 0.7;
      const edge = isRight ? box.left : window.innerWidth - box.right;
      const reached = START_MS + (index + (edge + over * 0.55) / (window.innerWidth + over * 2)) * RUN_MS;
      const flat = "perspective(1400px) translateY(0) rotateX(0deg)";
      item.animate(
        [
          { transform: "perspective(1400px) translateY(46%) rotateX(-78deg)", opacity: 0, easing: "cubic-bezier(0.2, 0.9, 0.3, 1)" },
          { opacity: 1, offset: 0.25, easing: "cubic-bezier(0.2, 0.9, 0.3, 1)" },
          { transform: flat, offset: 0.5, easing: "ease-in-out" },
          // The weight of the board presses it down for a moment.
          { transform: "perspective(1400px) translateY(9px) rotateX(0deg)", offset: 0.72, easing: "ease-in-out" },
          { transform: flat, opacity: 1 },
        ],
        { duration: 820, delay: Math.max(0, reached - 330), fill: "backwards" },
      );
    }
  });
}

export function readPose(page: ScrolledPage, now: number): BoardPose | null {
  // Into a project, on to the next one or back to the page: it jumps over there.
  if (page.root !== shownRoot) {
    if (shownRoot) blendFromShown(now);
    shownRoot = page.root;
    ride = null;
  }
  if (ride && now - ride.startedAt > START_MS + ride.rows.length * RUN_MS) {
    ride = null;
    blendFromShown(now);
  }
  let pose = ride ? ridePose(ride, now) : scrollPose(page);
  const opening = openingTime(now);
  if (pose && opening !== null && opening < LANDS) {
    const wave = page.root.querySelector<HTMLElement>('[data-rail="wave"]');
    pose = wave && opening > ROLLS_IN ? openingPose(opening, wave, pose) : null;
  }
  if (pose && blend) {
    const share = (now - blend.startedAt) / BLEND_MS;
    if (share >= 1) blend = null;
    else {
      const { from } = blend;
      const t = smooth(clamp(share));
      pose = {
        x: mix(from.x, pose.x, t),
        ground: mix(from.ground, pose.ground, t),
        length: mix(from.length, pose.length, t),
        turn: mix(from.turn, pose.turn, t),
        lift: mix(from.lift, pose.lift, t) + Math.sin(share * Math.PI) * pose.length * 0.18,
        flip: pose.flip,
        pitch: mix(from.pitch, pose.pitch, t),
      };
    }
  }
  if (pose && trickAt !== null) {
    const share = (now - trickAt) / TRICK_MS;
    const trick = kickflip(share, pose.length * 0.5);
    if (share >= 1) trickAt = null;
    else {
      pose = {
        ...pose,
        lift: pose.lift + trick.lift,
        flip: pose.flip + trick.flip,
        pitch: pose.pitch + trick.pitch,
      };
    }
  }
  shown = pose;
  return pose;
}
