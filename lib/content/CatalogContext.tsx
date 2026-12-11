"use client";
import { createContext, useContext, type ReactNode } from "react";
import type { Catalog } from "./catalog";

const Context = createContext<Catalog | null>(null);

/** Hands the live products, apps, services and projects to client components. */
export const CatalogProvider = ({ value, children }: { value: Catalog; children: ReactNode }) => <Context value={value}>{children}</Context>;

export function useCatalog(): Catalog {
  const value = useContext(Context);
  if (!value) throw new Error("useCatalog needs a CatalogProvider above it");
  return value;
}
