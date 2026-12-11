import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";

// named so a later change to "*" does not silently shut out search or answer engines
const crawlers = [
  "Googlebot", "Google-InspectionTool", "Google-Extended", "Bingbot", "DuckDuckBot", "Applebot", "Applebot-Extended",
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User",
  "meta-externalagent", "CCBot", "Amazonbot", "cohere-ai", "DuckAssistBot", "MistralAI-User",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: ["*", ...crawlers].map((userAgent) => ({ userAgent, allow: "/", disallow: ["/sw-admin", "/sw-preview", "/api/"] })),
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
