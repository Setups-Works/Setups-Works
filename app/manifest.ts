import type { MetadataRoute } from "next";
import { brand, description, tagline } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${brand} — ${tagline}`,
    short_name: brand,
    description,
    start_url: "/",
    display: "standalone",
    background_color: "#f6f6f6",
    theme_color: "#121214",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
