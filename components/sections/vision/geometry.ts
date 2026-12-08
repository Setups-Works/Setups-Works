import type { DeckFrame } from "@/hooks/useDeck";
import { designUnit } from "@/lib/motion";
import { galleryCards } from "./cards";

// [x, y] card centres in design pixels from the centre of the screen
export const stair = [[-503, -175], [-347, -91], [-150, -5], [-20, 80], [174, 135], [340, 245], [510, 310]];
// grid slots, in galleryCards order (the note card leaves through the left edge of the folder)
export const slots = [[70, 210], [-110, 210], [70, -54], [302, -54], [532, -54], [302, 210], [532, 210]];
export const smallSlots = [[-160, 304], [-340, 304], [-160, 118], [0, 118], [160, 118], [0, 304], [160, 304]];
// the inside of the folder, in the same units
export const win = { left: 12, right: 593, top: -128, bottom: 285 };
export const smallWin = { left: -230, right: 230, top: 62, bottom: 360 };
export const GRID = 0.97;
export const SMALL_GRID = 0.75;

// above the statement the cards first stack upright (back card high on the right), then fan out
export const upright = (i: number) => ({ x: 100 - i * 17, y: -240 + i * 20, r: 3 });
export const fan = (i: number) => ({ x: -115 + i * 24, y: -215 + (i - 3) * (i - 3) * 2 + i * 2, r: -14 + i * 5 });
export const lift = (mobile: boolean) => (mobile ? { k: 0.6, y: -60, s: 0.62 } : { k: 1, y: 0, s: 1 });
// phones: the same stair, fitted between the header and the bottom edge so every name stays clear of the next card
const smallStair = (i: number) => {
  const height = window.innerHeight / designUnit();
  const room = height - 140; // header above, a small margin below
  const step = Math.min(110, room / 7.26); // six steps plus one card
  const s = 0.62 * Math.min(1, step / 116);
  const top = -height / 2 + 128 + (room - 6 * step - 235 * s) / 2; // first card's top edge, from the middle
  return { x: -190 + i * 63, y: top + (235 * s) / 2 + i * step, s, top, step };
};
export const stairAt = (i: number, mobile: boolean) => (mobile ? smallStair(i) : { x: stair[i][0], y: stair[i][1], s: 1 });

export function galleryLayouts(mobile: boolean): DeckFrame[] {
  const { k, y: dy, s } = lift(mobile);
  const pile = galleryCards.map((_, i) => {
    const f = fan(i);
    return { x: f.x * k, y: f.y * k + dy, r: f.r, s };
  });
  const spread = galleryCards.map((_, i) => stairAt(i, mobile));
  if (mobile) {
    // the bubbles are placed by CSS from the same numbers as the cards
    const chips = document.querySelector<HTMLElement>(".stair-chip");
    const { top, step } = smallStair(0);
    chips?.style.setProperty("--top", `${top / 10}rem`);
    chips?.style.setProperty("--step", `${step / 10}rem`);
  }
  return [
    { at: 0, cards: pile },
    { at: 0.12, cards: pile },
    { at: 1, cards: spread },
  ];
}
