"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Shows the public header and footer everywhere except inside the admin panel, which has its own frame. */
export function ChromeGate({ top, bottom, children }: { top: ReactNode; bottom: ReactNode; children: ReactNode }) {
  const path = usePathname();
  if (path.startsWith("/sw-admin") || path.startsWith("/sw-preview")) return <>{children}</>;
  return (
    <>
      {top}
      <main>{children}</main>
      {bottom}
    </>
  );
}
