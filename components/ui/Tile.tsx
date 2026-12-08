import type { Brandable } from "@/types";
import { AppLink } from "./AppLink";
import { Icon } from "./Icon";

/** Logo, icon or initial on the item's colour. */
export function Mark({ name, logo, icon, color }: Brandable) {
  return (
    <span className="mark" style={{ background: color }}>
      {logo ? <img src={logo} alt="" /> : icon ? <Icon name={icon} /> : name[0]}
    </span>
  );
}

/** Square or tall card with a mark and a name, used by the travelling card decks. */
export function Tile({ item, label, href }: { item: Brandable; label: string; href?: string }) {
  const face = (
    <>
      <Mark {...item} color="#fff" />
      <span>
        <b>{item.name}</b>
        <small>{label}</small>
      </span>
    </>
  );
  // the decks repeat links that are elsewhere on the page, so keyboards skip them
  return href ? (
    <AppLink className="tile-face" style={{ background: item.color }} href={href} tabIndex={-1} draggable={false}>{face}</AppLink>
  ) : (
    <div className="tile-face" style={{ background: item.color }}>{face}</div>
  );
}
