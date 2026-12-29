import { readScrolledPage } from "@/components/board/page";

/** How the page moves like something lying on water. Sizes are in CSS pixels. */

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Project cards and everything marked with the class "floats" come up as the
 * page scrolls, one column after the other, and a quick scroll sends a swell
 * through them. Returns how to stop it.
 */
export function floatPage() {
  const cards = document.getElementsByClassName("project-card") as HTMLCollectionOf<HTMLElement>;
  const others = document.getElementsByClassName("floats") as HTMLCollectionOf<HTMLElement>;
  /** What this function moved each element by, to know where it would lie without it. */
  const moved = new WeakMap<Element, number>();
  let frame = 0;
  let last = readScrolledPage();
  let swell = 0;

  function move() {
    frame = requestAnimationFrame(move);
    const view = window.innerHeight;
    const width = window.innerWidth;
    const reach = Math.min(1, width / 1100);
    const page = readScrolledPage();
    const speed = page.root === last.root ? page.scrolled - last.scrolled : 0;
    swell += (Math.max(-1, Math.min(1, speed / 70)) - swell) * 0.09;
    last = page;
    const isCalm = Math.abs(swell) < 0.002;

    for (const card of cards) {
      // The list item stays in its place; only the card inside it moves.
      const place = card.parentElement?.getBoundingClientRect();
      if (!place || place.bottom < -200 || place.top > view + 400) continue;
      const across = (place.left + place.width / 2) / width;
      const below = clamp((place.top - view * (0.8 - across * 0.12)) / (view * 0.4));
      const phase = across * 4.4 + (place.top / view) * 2;
      const y = below * below * 170 + Math.sin(phase) * swell * 36 * reach;
      const lean = -below * 34 + swell * 6;
      const roll = Math.cos(phase) * swell * 2.4 * reach + below * (across - 0.5) * 10;
      card.style.transform =
        isCalm && below === 0
          ? ""
          : `perspective(1300px) translate3d(0, ${y.toFixed(2)}px, ${(-below * 160).toFixed(1)}px) rotateX(${lean.toFixed(2)}deg) rotate(${roll.toFixed(2)}deg)`;
    }

    for (const element of others) {
      const box = element.getBoundingClientRect();
      const top = box.top - (moved.get(element) ?? 0);
      if (top + box.height < -200 || top > view + 400) continue;
      const across = (box.left + box.width / 2) / width;
      const below = clamp((top - view * (0.8 - across * 0.1)) / (view * 0.35));
      const y = below * below * 120 + Math.sin(across * 4.4 + (top / view) * 2) * swell * 20 * reach;
      moved.set(element, y);
      element.style.transform = isCalm && below === 0 ? "" : `translate3d(0, ${y.toFixed(2)}px, 0)`;
      if (element.style.transform === "") moved.set(element, 0);
    }
  }

  frame = requestAnimationFrame(move);
  return () => cancelAnimationFrame(frame);
}
