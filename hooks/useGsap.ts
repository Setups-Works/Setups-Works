"use client";
import { useEffect, useRef } from "react";
import { gsap, reduced } from "@/lib/motion";

/** Runs `fn` inside a gsap context scoped to the returned ref. */
export function useGsap<T extends HTMLElement = HTMLDivElement>(fn: (el: T) => void) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const ctx = gsap.context(() => fn(el), el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ref;
}
