import { Reveal } from "@/components/motion/Reveal";
import { Words } from "@/components/motion/Words";
import { Chip } from "@/components/ui/Chip";
import { MiniIcons } from "@/components/ui/MiniIcons";
import type { IconName } from "@/components/ui/Icon";

type Props = {
  icon: IconName;
  /** two words: the second is coloured, as on the home page */
  eyebrow: [string, string];
  /** two lines: the second is set in italic */
  title: [string, string];
  intro: string;
  chips: [string, string];
};

/** Top of a menu page, in the style of the home page headings: centred, with two floating tags. */
export function PageIntro({ icon, eyebrow, title, intro, chips }: Props) {
  return (
    <header className="section intro">
      <MiniIcons icons={[icon]} />
      <Reveal as="p" className="eyebrow">{eyebrow[0]} <em>{eyebrow[1]}</em></Reveal>
      <Words as="h1" className="h2" lines={title} />
      <Words as="p" className="body" lines={[intro]} stagger={0.03} />
      <Chip color="#1f26f0" style={{ left: "11%", top: "17rem" }}>@{chips[0]}</Chip>
      <Chip color="#c2440c" style={{ right: "11%", top: "25rem" }} delay={1.1} opposite>@{chips[1]}</Chip>
    </header>
  );
}
