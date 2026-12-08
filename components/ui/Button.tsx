import type { ReactNode } from "react";
import { AppLink } from "./AppLink";

type Props = {
  href: string;
  variant?: "dark" | "light" | "pink";
  size?: "small";
  className?: string;
  children: ReactNode;
};

export function Button({ href, variant, size, className, children }: Props) {
  return (
    <AppLink href={href} className={["btn", variant, size, className].filter(Boolean).join(" ")}>
      {children}
    </AppLink>
  );
}
