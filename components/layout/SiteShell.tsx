import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { MotionRoot } from "./MotionRoot";
import { Nav } from "./Nav";
import { SmoothScroll } from "./SmoothScroll";

/** The frame around every page: smooth scrolling, header and footer. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <MotionRoot>
      <SmoothScroll />
      <Nav />
      <main>{children}</main>
      <Footer />
    </MotionRoot>
  );
}
