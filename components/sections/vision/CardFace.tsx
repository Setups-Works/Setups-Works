import { AppLink } from "@/components/ui/AppLink";
import { Tile } from "@/components/ui/Tile";
import type { Service } from "@/types";

/** A service tile, or the note card when there is no service. */
export function CardFace({ service }: { service: Service | null }) {
  return service ? (
    <Tile item={service} label="Service" href={`/services/${service.slug}`} />
  ) : (
    <AppLink className="note" href="/about" tabIndex={-1} draggable={false}>
      <i className="badge">✦</i>
      <b>Idea to<br />launch</b>
      <small>• One team</small>
      <p>Design, development and support from the same people.</p>
    </AppLink>
  );
}
