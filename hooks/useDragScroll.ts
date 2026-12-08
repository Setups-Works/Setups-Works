"use client";
import { useRef, type MouseEvent, type PointerEvent, type RefObject } from "react";

/**
 * Lets the mouse drag a sideways scroller (touch screens already swipe it). Spread the result onto
 * the scroller. On release it settles on the nearest `item`, and a drag never counts as a click.
 */
export function useDragScroll(ref: RefObject<HTMLElement | null>, item: string) {
  const drag = useRef({ down: false, moved: false, x: 0, from: 0 });

  const end = () => {
    const el = ref.current!, state = drag.current;
    if (!state.down) return;
    state.down = false;
    if (!state.moved) return;
    const items = [...el.querySelectorAll<HTMLElement>(item)];
    const offsets = items.map((i) => i.offsetLeft - items[0].offsetLeft);
    const nearest = offsets.reduce((a, b) => (Math.abs(b - el.scrollLeft) < Math.abs(a - el.scrollLeft) ? b : a));
    el.scrollTo({ left: nearest, behavior: "smooth" });
    // snapping stays off until the glide is over, or it would jump
    setTimeout(() => el.classList.remove("dragging"), 450);
  };

  return {
    onPointerDown: (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      drag.current = { down: true, moved: false, x: e.clientX, from: ref.current!.scrollLeft };
    },
    onPointerMove: (e: PointerEvent) => {
      const el = ref.current!, state = drag.current;
      if (!state.down) return;
      const by = e.clientX - state.x;
      if (!state.moved) {
        if (Math.abs(by) < 6) return;
        state.moved = true;
        el.setPointerCapture(e.pointerId);
        el.classList.add("dragging");
      }
      el.scrollLeft = state.from - by;
    },
    onPointerUp: end,
    onPointerCancel: end,
    onPointerLeave: () => { if (!drag.current.moved) drag.current.down = false; },
    onClickCapture: (e: MouseEvent) => {
      if (!drag.current.moved) return;
      drag.current.moved = false;
      e.preventDefault();
      e.stopPropagation();
    },
    // stops the browser dragging the link itself
    onDragStart: (e: MouseEvent) => e.preventDefault(),
  };
}
