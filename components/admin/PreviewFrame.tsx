"use client";
import { Component, useEffect, useState, type ReactNode } from "react";
import { AppView, ProductView, ProjectView } from "@/components/sections/catalog/EntryViews";
import { appColorOf } from "@/data/apps";
import { appContentOf } from "@/data/appContent";
import type { Kind } from "@/lib/content/catalog";
import type { Product, Project, StoreApp } from "@/types";

type Draft = { kind: Kind; record: Record<string, unknown> };

class Guard extends Component<{ children: ReactNode; reset: unknown }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidUpdate(prev: { reset: unknown }) { if (prev.reset !== this.props.reset && this.state.failed) this.setState({ failed: false }); }
  render() { return this.state.failed ? <p style={{ padding: 40, font: "16px system-ui", color: "#666" }}>The preview cannot draw this yet. Keep filling in the form.</p> : this.props.children; }
}

/** The page being edited, drawn with the site's own components from whatever the editor last sent. */
export function PreviewFrame() {
  const [draft, setDraft] = useState<Draft | null>(null);

  useEffect(() => {
    const receive = (e: MessageEvent) => {
      if (e.origin !== location.origin || e.data?.type !== "draft") return;
      setDraft({ kind: e.data.kind, record: e.data.record });
    };
    // links in a preview do nothing
    const stop = (e: MouseEvent) => { if ((e.target as HTMLElement).closest("a")) e.preventDefault(); };
    window.addEventListener("message", receive);
    document.addEventListener("click", stop, true);
    window.parent.postMessage({ type: "ready" }, location.origin);
    return () => { window.removeEventListener("message", receive); document.removeEventListener("click", stop, true); };
  }, []);

  if (!draft) return <p style={{ padding: 40, font: "16px system-ui", color: "#666" }}>Loading preview…</p>;
  const r = draft.record;
  let view: ReactNode = null;
  if (draft.kind === "products") view = <ProductView product={r as unknown as Product} />;
  if (draft.kind === "projects") view = <ProjectView project={r as unknown as Project} />;
  if (draft.kind === "apps") {
    const app = r as unknown as StoreApp;
    view = <AppView app={app} content={appContentOf(app)} color={appColorOf(app)} />;
  }
  return <main><Guard reset={JSON.stringify(r)}>{view}</Guard></main>;
}
