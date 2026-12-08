"use client";
import { useEffect, useRef, type RefObject } from "react";
import { clamp01, designUnit, gsap, isMobile, lerp, reduced } from "@/lib/motion";

export type CardPose = { x: number; y: number; r?: number; s?: number; o?: number; lift?: number };
export type DeckFrame = { at: number; cards: CardPose[]; stack?: { x: number; y: number } };
export type DeckIntro = { enter: number; spread: number };

/**
 * Cards that travel between layouts as you scroll.
 * `layouts(mobile)` returns frames where `at` is the screen index and x/y are design pixels
 * from the centre of that screen.
 * `intro` (optional ref) holds {enter, spread} values animated from outside.
 */
export function useDeck(layouts: (mobile: boolean) => DeckFrame[], intro?: RefObject<DeckIntro>) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current!;
    const cards = [...root.querySelectorAll<HTMLElement>(".deck-card")];
    const ease = gsap.parseEase("power1.inOut");
    const still = reduced();
    let frames: DeckFrame[], unit: number, screenH: number, last = "";

    const measure = () => {
      unit = designUnit();
      screenH = root.querySelector<HTMLElement>(".screen")!.offsetHeight;
      frames = layouts(isMobile());
      last = "";
    };

    const draw = () => {
      const pos = still ? 0 : -root.getBoundingClientRect().top / screenH;
      const { spread = 1, enter = 1 } = intro?.current ?? {};
      const key = `${pos.toFixed(4)}|${spread.toFixed(4)}|${enter.toFixed(4)}`;
      if (key === last) return;
      last = key;

      let i = 0;
      while (i < frames.length - 2 && pos > frames[i + 1].at) i++;
      const from = frames[i], to = frames[i + 1];
      const raw = clamp01((pos - from.at) / (to.at - from.at));
      // the whole deck stays in view while it travels between two screens
      const screen = lerp(from.at, to.at, raw);

      cards.forEach((card, c) => {
        const a = from.cards[c], b = to.cards[c];
        // a small per-card delay makes the cards peel off one after another
        const t = ease(clamp01((raw - (c / cards.length) * 0.14) / 0.86));
        let x = lerp(a.x, b.x, t), y = lerp(a.y, b.y, t), r = lerp(a.r ?? 0, b.r ?? 0, t);
        const s = lerp(a.s ?? 1, b.s ?? 1, t);

        const stack = frames[0].stack;
        if (intro && stack && i === 0) {
          const k = (1 - spread) * (1 - t);
          x = lerp(x, stack.x + c * 1.5, k);
          y = lerp(y, stack.y, k) + (1 - enter) * 620;
          r = lerp(r, (c - 3) * 1.2, k) - (1 - enter) * 26;
        }
        card.style.transform =
          `translate3d(${x * unit}px, ${screen * screenH + screenH / 2 + y * unit}px, 0) translate(-50%,-50%) rotate(${r}deg) scale(${s})`;
        card.style.opacity = String(lerp(a.o ?? 1, b.o ?? 1, t));
        card.style.setProperty("--lift", String(lerp(a.lift ?? 0, b.lift ?? 0, t)));
      });
    };

    measure();
    draw();
    const onResize = () => { measure(); draw(); };
    window.addEventListener("resize", onResize);
    // layouts that measure text need to run again once the font is in
    document.fonts.ready.then(onResize);
    gsap.ticker.add(draw);
    return () => {
      window.removeEventListener("resize", onResize);
      gsap.ticker.remove(draw);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ref;
}
