import type { DeckFrame } from "@/hooks/useDeck";
import { designUnit } from "@/lib/motion";
import { heroCards } from "./cards";

// [x, y, rotation] in design pixels from the centre of a 1380 x 850 screen: a tilted, overlapping fan
const fan = [[-370, 112, -11], [-188, 82, -6], [0, 76, -1], [186, 82, 4], [370, 100, 9]];

// phones: the desktop stair at 16/27 of its size (design pixels: 520 across), starting under the buttons.
// The same numbers place the bubbles, which read --stair (the first card's top edge).
function stairTop() {
  const copy = document.querySelector<HTMLElement>(".showcase-copy")!;
  const screen = document.querySelector<HTMLElement>(".screen")!;
  const unit = designUnit();
  const top = copy.offsetTop + copy.offsetHeight + 90 * unit;
  copy.parentElement!.style.setProperty("--stair", `${top}px`);
  return (top - screen.offsetHeight / 2) / unit + 80;
}

export function heroLayouts(mobile: boolean): DeckFrame[] {
  const hero = fan.map(([x, y, r]) => (mobile ? { x: x * 0.36, y: y * 0.4, r, s: 0.5 } : { x, y, r, s: 1 }));
  const stack = heroCards.map((_, i) => ({ x: (i - 4) * 3, y: mobile ? 60 : 70, s: mobile ? 0.5 : 0.82 }));
  // second screen: placed as in the design, 27rem cards stepping 17.5rem right and 5.75rem down,
  // running off the bottom and right. Phones get the same stair, smaller, starting under the buttons.
  // `lift` moves each name up under its logo so the lower cards still show it.
  const top = mobile ? stairTop() : 0;
  const stair = heroCards.map((_, i) =>
    mobile
      ? { x: -164 + i * 82, y: top + i * 44, s: 16 / 22, lift: 1 }
      : { x: -38 + i * 175, y: 143 + i * 57.5, s: 27 / 22, lift: 1 });
  return [
    { at: 0, cards: hero, stack: { x: 0, y: 40 } },
    { at: 0.5, cards: stack },
    { at: 1, cards: stair },
  ];
}
