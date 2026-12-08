"use client";
import { useEffect, useRef } from "react";
import { designUnit, gsap, isMobile, reduced } from "@/lib/motion";
import { GRID, SMALL_GRID, slots, smallSlots, smallWin, stairAt, win } from "./geometry";

// order the icons drop in: the bottom of the pile lands first
const order = [5, 6, 7, 1, 2, 3, 4, 0];

/**
 * The staircase closing into the folder. The cards, the white window that clips them, the tabs, the
 * icons and the copy all live in one pinned screen and run on one timeline, so they cannot drift.
 */
export function useFolder() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const track = ref.current!;
    const q = (sel: string) => [...track.querySelectorAll<HTMLElement>(sel)];
    const screen = track.querySelector<HTMLElement>(".vision")!;
    const layer = track.querySelector<HTMLElement>(".folder-window")!;
    const deckLayer = track.parentElement!.querySelector<HTMLElement>(".deck-layer")!;
    const still = reduced();
    let ctx: gsap.Context | undefined, tl: gsap.core.Timeline, open = false, shown: boolean | null = null;

    const build = () => {
      ctx?.revert();
      ctx = gsap.context(() => {
        const mobile = isMobile();
        const unit = designUnit();
        const W = screen.clientWidth, H = screen.clientHeight;
        const box = mobile ? smallWin : win;
        const radius = 20 * unit;
        let drop = 0;
        const folder = track.querySelector<HTMLElement>(".folder")!;
        folder.style.top = "";
        if (mobile) {
          const copy = track.querySelector<HTMLElement>(".vision-copy")!;
          const top = Math.max(folder.offsetTop, copy.offsetTop + copy.offsetHeight + 28);
          drop = (top - folder.offsetTop) / unit;
          folder.style.top = `${top}px`;
        }
        const inset = [H / 2 + (box.top + drop) * unit, W / 2 - box.right * unit, H / 2 - (box.bottom + drop) * unit, W / 2 + box.left * unit];
        const rise = { opacity: 0, y: "0.35em", rotate: 5, filter: "blur(6px)" };
        const risen = { opacity: 1, y: 0, rotate: 0, filter: "blur(0px)", duration: 0.7, ease: "power3.out" };
        const move = { duration: 1.05, ease: "power3.inOut" };

        tl = gsap.timeline({ paused: true })
          .fromTo(q(".stair-chip"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.25 }, 0)
          // the white window closes in around the cards while they find their places
          .fromTo(layer, { backgroundColor: "rgba(255,255,255,0)" }, { backgroundColor: "rgba(255,255,255,1)", duration: 0.35 }, 0)
          .fromTo(layer,
            { clipPath: `inset(0px 0px 0px 0px round ${radius}px)` },
            { clipPath: `inset(${inset.map((v) => `${v}px`).join(" ")} round ${radius}px)`, ...move }, 0);

        q(".fcard").forEach((card, i) => {
          const from = stairAt(i, mobile);
          const [x, y] = (mobile ? smallSlots : slots)[i];
          tl.fromTo(card,
            { x: from.x * unit, y: from.y * unit, scale: from.s },
            { x: x * unit, y: (y + drop) * unit, scale: mobile ? SMALL_GRID : GRID, ...move }, 0);
        });

        tl.fromTo(q(".folder-sheet, .folder-lip"), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 1)
          // the two tabs slide up from behind the cards
          .fromTo(q(".tab-dark"), { yPercent: 101 }, { yPercent: 0, duration: 0.65, ease: "power3.out" }, 1.05)
          .fromTo(q(".tab-light"), { yPercent: 225 }, { yPercent: 0, duration: 0.8, ease: "power3.out" }, 1.1)
          .fromTo(q(".create"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)" }, 1.5)
          .fromTo(q(".vision-copy .mini-icons"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, 0.5)
          .fromTo(q(".vision-copy h2 .w"), rise, { ...risen, stagger: 0.11 }, 1.2)
          .fromTo(q(".vision-copy p .w"), rise, { ...risen, stagger: 0.025 }, 1.6)
          .fromTo(q(".vision-copy .buttons"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, 2.2);

        const icons = q(".pile span");
        order.forEach((icon, n) => {
          tl.fromTo(icons[icon],
            { y: -340 * unit, rotation: (icon % 2 ? 1 : -1) * 120, opacity: 0 },
            { y: 0, rotation: 0, opacity: 1, duration: 0.8, ease: "back.out(1.25)" }, 0.55 + n * 0.08);
        });
      }, track);
      if (open || still) tl.progress(1);
    };

    // the scrolling deck and the pinned copies swap places while both show the same staircase
    const show = (on: boolean) => {
      if (shown === on) return;
      shown = on;
      layer.style.visibility = on ? "visible" : "hidden";
      deckLayer.style.visibility = on ? "hidden" : "";
    };

    const check = () => {
      const pos = -track.getBoundingClientRect().top / screen.offsetHeight;
      show(pos >= -0.001);
      if (!open && pos > 0.18) {
        open = true;
        gsap.killTweensOf(tl);
        tl.play();
      } else if (open && pos < 0.08) {
        open = false;
        tl.pause();
        gsap.killTweensOf(tl);
        if (pos < 0) tl.progress(0); // already scrolled back into the staircase
        else gsap.to(tl, { time: 0, duration: 1, ease: "power1.inOut" });
      }
    };

    build();
    // the copy can grow a line once the font arrives
    document.fonts.ready.then(() => { if (ref.current) build(); });
    if (still) { show(true); return () => ctx?.revert(); }
    check();
    window.addEventListener("resize", build);
    gsap.ticker.add(check);
    return () => {
      window.removeEventListener("resize", build);
      gsap.ticker.remove(check);
      gsap.killTweensOf(tl);
      ctx?.revert();
    };
  }, []);
  return ref;
}
