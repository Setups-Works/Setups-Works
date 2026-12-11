import type { ReactNode } from "react";
import { ChromeGate } from "./ChromeGate";
import { Footer } from "./Footer";
import { MotionRoot } from "./MotionRoot";
import { Nav } from "./Nav";
import { SmoothScroll } from "./SmoothScroll";

/** The frame around every public page: smooth scrolling, header and footer. The admin panel skips it. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <MotionRoot>
      <ChromeGate top={<><SmoothScroll /><Nav /></>} bottom={<Footer />}>{children}</ChromeGate>
    </MotionRoot>
  );
}
