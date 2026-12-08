import { AppLink } from "@/components/ui/AppLink";

export function Folder() {
  return (
    <div className="folder">
      <span className="folder-sheet" />
      <div className="folder-head">
        <div className="tab-light">Services<AppLink className="create" href="/start-project"><i>+</i>Enquire</AppLink></div>
        <div className="tab-dark">Setups Works</div>
      </div>
      <span className="folder-lip" />
    </div>
  );
}
