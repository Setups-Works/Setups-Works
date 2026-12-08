import { Reveal, type RevealProps } from "@/components/motion/Reveal";
import { Icon, type IconName } from "./Icon";

type Props = {
  icons: IconName[];
  className?: string;
  /** Reveal settings, or `false` when a parent timeline animates the row */
  reveal?: Omit<RevealProps, "className" | "children"> | false;
};

/** Row of small square icon badges. */
export function MiniIcons({ icons, className, reveal = {} }: Props) {
  const classes = className ? `mini-icons ${className}` : "mini-icons";
  const items = icons.map((name) => (
    <span key={name}><Icon name={name} /></span>
  ));
  return reveal ? (
    <Reveal className={classes} {...reveal}>{items}</Reveal>
  ) : (
    <div className={classes}>{items}</div>
  );
}
