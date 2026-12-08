"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<"a">, "href"> & { href: string };

/**
 * Use for every link. Other websites open in a new tab, a link to a section of the current page
 * stays a plain anchor so Lenis can smooth-scroll to it, and the rest is client-side navigation.
 */
export function AppLink({ href, ...props }: Props) {
  const pathname = usePathname();
  if (/^https?:/.test(href)) return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
  if (/^(mailto|tel):/.test(href)) return <a href={href} {...props} />;
  const [path, hash] = href.split("#");
  if (hash !== undefined && (path === "" || path === pathname)) return <a href={`#${hash}`} {...props} />;
  return <Link href={href} {...props} />;
}
