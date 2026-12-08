"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap, reduced } from "@/lib/motion";

type Ball = { el: HTMLElement; r: number; x: number; y: number; vx: number; vy: number; a: number };

/** Circles that drop under gravity and pile up on the floor of their box. */
export function IconDrop({ icons, className = "", spots }: {
  icons: ReactNode[];
  className?: string;
  /** fixed landing places [share of the width, height above the floor in diameters]; scattered pile when left out */
  spots?: [number, number][];
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = ref.current!;
    const els = [...box.children] as HTMLElement[];
    let balls: Ball[] = [], running = false, calm = 0;

    const reset = () => {
      const w = box.clientWidth, r = els[0].offsetWidth / 2;
      balls = els.map((el, i) => ({
        el, r,
        x: spots ? Math.max(r, spots[i][0] * w) : r + ((i * 0.618) % 1) * (w - 2 * r),
        y: -r - i * r * 1.1,
        vx: spots ? 0 : (i % 2 ? 1 : -1) * 1.2, vy: 0, a: i * 40,
      }));
    };
    const paint = () =>
      balls.forEach((b) => {
        b.el.style.transform = `translate(${b.x - b.r}px, ${b.y - b.r}px) rotate(${b.a}deg)`;
      });

    const stop = () => { running = false; gsap.ticker.remove(step); };
    // fixed-size physics steps, so the fall takes the same time at any frame rate
    let owed = 0;
    function step(_time: number, delta: number) {
      owed = Math.min(owed + delta / 16.7, 8);
      for (; owed >= 1 && running; owed--) simulate();
      paint();
    }
    function simulate() {
      const w = box.clientWidth, h = box.clientHeight;
      balls.forEach((b) => {
        b.vy += 0.55;
        b.x += b.vx; b.y += b.vy; b.a += b.vx * 2;
        const floor = h - b.r - (spots ? spots[balls.indexOf(b)][1] * 2 * b.r : 0);
        if (b.y > floor) { b.y = floor; b.vy *= -0.36; b.vx *= 0.92; }
        if (b.x < b.r) { b.x = b.r; b.vx *= -0.6; }
        if (b.x > w - b.r) { b.x = w - b.r; b.vx *= -0.6; }
      });
      for (let k = 0; k < (spots ? 0 : 4); k++)
        for (let i = 0; i < balls.length; i++)
          for (let j = i + 1; j < balls.length; j++) {
            const a = balls[i], b = balls[j];
            const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.01;
            const over = a.r + b.r - d;
            if (over <= 0) continue;
            const nx = dx / d, ny = dy / d;
            a.x -= (nx * over) / 2; a.y -= (ny * over) / 2;
            b.x += (nx * over) / 2; b.y += (ny * over) / 2;
            const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
            if (rel < 0) {
              a.vx += rel * nx * 0.6; a.vy += rel * ny * 0.6;
              b.vx -= rel * nx * 0.6; b.vy -= rel * ny * 0.6;
            }
          }
      const motion = balls.reduce((m, b) => m + Math.abs(b.vx) + Math.abs(b.vy), 0);
      calm = motion < balls.length * 0.7 ? calm + 1 : 0;
      if (calm > 60) stop();
    }
    const start = () => { if (!running) { running = true; calm = 0; gsap.ticker.add(step); } };

    reset();
    if (reduced()) {
      balls.forEach((b, i) => {
        if (!spots) b.x = b.r + i * b.r * 1.9;
        b.y = box.clientHeight - b.r - (spots ? spots[i][1] * 2 * b.r : 0);
      });
      paint();
      return;
    }
    paint();
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) { reset(); start(); } else stop();
      },
      { threshold: 0.35 }
    );
    io.observe(box);
    return () => { io.disconnect(); stop(); };
  }, []);

  return (
    <div ref={ref} className={`drop ${className}`} aria-hidden="true">
      {icons.map((ic, i) => (
        <span key={i}>{ic}</span>
      ))}
    </div>
  );
}
