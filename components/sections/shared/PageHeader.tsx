import { Words } from "@/components/motion/Words";
import { AppLink } from "@/components/ui/AppLink";
import { CtaButtons } from "@/components/ui/CtaButtons";
import { Mark } from "@/components/ui/Tile";
import type { Action, Brandable } from "@/types";

type Props = {
  eyebrow: string;
  title: string;
  intro: string;
  back?: Action;
  item?: Brandable;
  actions?: Action[];
};

/** Top of every inner page. */
export function PageHeader({ eyebrow, title, intro, back, item, actions }: Props) {
  return (
    <header className="section page-header">
      {back && <AppLink className="back" href={back.href}>← {back.label}</AppLink>}
      {item && <Mark {...item} />}
      <p className="eyebrow">{eyebrow}</p>
      <Words as="h1" className="h2" lines={[title]} stagger={0.07} />
      <p className="lead">{intro}</p>
      {actions && <CtaButtons actions={actions} />}
    </header>
  );
}
