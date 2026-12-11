import type { Metadata } from "next";
import { PreviewFrame } from "@/components/admin/PreviewFrame";
import { requireAdmin } from "@/lib/admin/auth";

export const metadata: Metadata = { title: "Preview", robots: { index: false, follow: false } };

/** Drawn inside the admin editor. It shows the real page components with the draft sent from the editor. */
export default async function PreviewPage() {
  await requireAdmin();
  return <PreviewFrame />;
}
