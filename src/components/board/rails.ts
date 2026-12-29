import { waveAt } from "@/components/intro/waves";
import type { ScrolledPage } from "./page";

/** Where the scroll finds the board, as a share of the window height. */
const ENTERS_AT = 0.62;

export const boardLength = () => Math.min(360, Math.max(170, window.innerWidth * 0.25));

export type Ground = { y: number; slope: number };

/** A line on the page the board rolls along, from one place to another, in CSS pixels of the window. */
export type Rail = {
  from: number;
  to: number;
  length: number;
  /** The scroll position at which the board arrives. */
  startsAt: number;
  groundAt: (x: number) => Ground;
};

/** Elements that carry the board name their kind in data-rail. */
type RailKind = "wave" | "cards" | "lines" | "line" | "end" | "start" | "aside";

/** The sheet of the waves that carries the board. */
export const WAVE_SHEET = 3;

const within = (box: DOMRect, share: number) => box.left + box.width * share;

function waveRail(canvas: HTMLElement, scrolled: number, isFirst: boolean): Rail {
  const box = canvas.getBoundingClientRect();
  return {
    from: within(box, 0.82),
    to: within(box, 0.42),
    length: boardLength(),
    startsAt: isFirst ? 0 : scrolled + box.top + box.height * 0.45 - window.innerHeight * ENTERS_AT,
    groundAt: (x) => waveAt(canvas, WAVE_SHEET, x) ?? { y: box.top + box.height * 0.66, slope: 0 },
  };
}

/** Each row of cards is a rail; the board changes direction from row to row. */
function cardRails(list: HTMLElement, scrolled: number): Rail[] {
  const rows: HTMLElement[][] = [];
  for (const item of list.children as HTMLCollectionOf<HTMLElement>) {
    // Wide windows hide one of the first cards; it has no place on the page.
    if (item.offsetParent === null) continue;
    const row = rows.at(-1);
    if (row && Math.abs(row[0].offsetTop - item.offsetTop) < 4) row.push(item);
    else rows.push([item]);
  }
  const box = list.getBoundingClientRect();
  const longest = boardLength();
  return rows.map((row, index) => {
    const length = Math.min(longest, row[0].offsetWidth * 0.8);
    const ends = [box.left + length * 0.5, box.right - length * 0.5];
    return {
      from: ends[index % 2],
      to: ends[(index + 1) % 2],
      length,
      startsAt: scrolled + row[0].getBoundingClientRect().top - window.innerHeight * ENTERS_AT,
      groundAt: (x) => {
        // The cards float at slightly different heights: near a gap, take something in between.
        let weights = 0;
        let sum = 0;
        for (const item of row) {
          const card = (item.firstElementChild ?? item).getBoundingClientRect();
          const away = Math.max(0, card.left - x, x - card.right);
          const weight = Math.exp(-away / 30);
          weights += weight;
          sum += weight * card.top;
        }
        return { y: sum / weights, slope: 0 };
      },
    };
  });
}

/** Upper edges of single elements. The band keeps the board over an empty part of the line. */
function lineRail(element: Element, band: readonly [number, number], scrolled: number): Rail {
  const box = element.getBoundingClientRect();
  return {
    from: within(box, band[0]),
    to: within(box, band[1]),
    length: boardLength() * 0.62,
    startsAt: scrolled + box.top - window.innerHeight * ENTERS_AT,
    groundAt: () => ({ y: box.top, slope: 0 }),
  };
}

export function readRails({ root, scrolled, lowest }: ScrolledPage): Rail[] {
  const all = [...root.querySelectorAll<HTMLElement>("[data-rail]")].flatMap((element, index): Rail[] => {
    const kind = element.dataset.rail as RailKind;
    switch (kind) {
      case "wave":
        return [waveRail(element, scrolled, index === 0)];
      case "cards":
        return cardRails(element, scrolled);
      case "lines":
        return [...element.children].map((child, line) =>
          lineRail(child, line % 2 === 0 ? [0.4, 0.66] : [0.66, 0.4], scrolled),
        );
      case "line":
        return [lineRail(element, [0.45, 0.85], scrolled)];
      case "start":
        return [{ ...lineRail(element, [0.8, 0.2], scrolled), startsAt: 0 }];
      case "aside":
        return [lineRail(element, index % 2 === 0 ? [0.27, 0.16] : [0.16, 0.27], scrolled)];
      case "end": {
        const rail = lineRail(element, [0.25, 0.86], scrolled);
        return [{ ...rail, startsAt: Math.min(rail.startsAt, lowest - window.innerHeight * 0.12) }];
      }
      default:
        return kind satisfies never;
    }
  });
  // Lines close together would make it jump all the time: it passes over those.
  const rails: Rail[] = [];
  for (const [index, rail] of all.entries()) {
    const previous = rails.at(-1);
    const isLast = index === all.length - 1;
    if (previous && !isLast && rail.startsAt - previous.startsAt < window.innerHeight * 0.26) continue;
    if (previous && isLast && rail.startsAt <= previous.startsAt) continue;
    rails.push(rail);
  }
  return rails;
}
