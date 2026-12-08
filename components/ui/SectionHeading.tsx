import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Words, type Line } from "@/components/motion/Words";

type Props = {
  eyebrow?: ReactNode;
  title: Line[];
  titleClassName?: string;
  /** "h1" when this heading opens a page */
  titleAs?: "h1" | "h2";
  titleStart?: string;
  body?: string;
  bodyStagger?: number;
};

/** Eyebrow, title and intro text. Renders no wrapper, so the parent controls the layout. */
export function SectionHeading({ eyebrow, title, titleClassName = "h2", titleStart, titleAs, body, bodyStagger = 0.04 }: Props) {
  return (
    <>
      {eyebrow && <Reveal as="p" className="eyebrow">{eyebrow}</Reveal>}
      <Words as={titleAs} className={titleClassName} lines={title} start={titleStart} />
      {body && <Words as="p" className="body" lines={[body]} stagger={bodyStagger} />}
    </>
  );
}
