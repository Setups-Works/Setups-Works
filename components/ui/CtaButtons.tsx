import { Reveal } from "@/components/motion/Reveal";
import type { Action } from "@/types";
import { Button } from "./Button";

/** A row of actions; the first one is the main one. */
export function CtaButtons({ actions, delay = 0 }: { actions: Action[]; delay?: number }) {
  return (
    <Reveal className="buttons" delay={delay} stagger={0.15}>
      {actions.map((a, i) => (
        <Button key={a.href} href={a.href} variant={i === 0 ? "dark" : undefined}>{a.label}</Button>
      ))}
    </Reveal>
  );
}
