import type { NextConfig } from "next";

// addresses from the previous site, so links and search results keep working
const moved: [from: string, to: string][] = [
  ["/get-started", "/start-project"],
  ["/portfolio", "/projects"],
  ["/portfolio/:slug", "/projects"],
  ["/case-studies", "/projects"],
  ["/case-studies/:slug", "/projects"],
  ["/team/:slug", "/team"],
  ["/search", "/"],
  ["/blog/do-you-need-an-app-or-a-better-website", "/blog/website-web-app-or-mobile-app"],
  ["/blog/publishing-your-first-app-to-the-play-store", "/blog/before-you-publish-an-android-app"],
  ["/blog/what-ai-can-actually-do-for-a-small-business", "/blog/where-ai-helps-a-small-business"],
  ["/blog/custom-software-vs-off-the-shelf", "/services/custom-software"],
  ["/products/kids-word-puzzle", "/apps/kids-word-puzzle"],
  ["/products/ultimate-maths-quiz", "/apps/ultimate-maths-quiz"],
  ["/products/codeforgeai-io", "/products/lab"],
  ["/products/gst-report-for-woocommerce", "/products"],
  ...Object.entries({
    "custom-software": ["software-development", "spring-boot-development", "api-development"],
    "web-development": ["website-development", "react-development", "nextjs", "nodejs", "mern-stack", "wordpress-development", "devops", "hosting", "maintenance"],
    "ui-ux-design": ["brand-identity"],
    "mobile-app-development": ["play-store-publishing"],
    "digital-marketing": ["seo"],
    "e-commerce": ["woocommerce", "shopify"],
    "ai": ["ai-development", "automation"],
  }).flatMap(([to, old]) => old.map((from): [string, string] => [`/services/${from}`, `/services/${to}`])),
];

// not carried over yet: temporary, so they can come back at the same address
const parked: [from: string, to: string][] = [
  ...[
    "postgresql-vs-mongodb", "build-ai-feature-or-use-chatgpt", "fixed-price-vs-time-and-materials", "do-you-need-microservices", "why-most-rebrands-fail",
    "how-much-does-a-website-cost-in-india", "why-your-website-is-slow", "nextjs-or-wordpress", "shopify-or-woocommerce", "seo-first-90-days-new-website", "what-devops-means-for-a-small-team",
    "react-native-vs-flutter", "ai-chatbots-for-customer-support", "how-to-brief-a-design-agency", "rest-vs-graphql", "local-seo-for-small-businesses",
  ].map((slug): [string, string] => [`/blog/${slug}`, "/blog"]),
];

const nextConfig: NextConfig = {
  // image uploads in the admin panel are sent as server action requests
  experimental: { serverActions: { bodySizeLimit: "5mb" } },
  redirects: async () => [
    // the admin panel lives at /sw-admin; the obvious address just goes home
    { source: "/admin", destination: "/", permanent: false },
    { source: "/admin/:path*", destination: "/", permanent: false },
    ...moved.map(([source, destination]) => ({ source, destination, permanent: true })),
    ...parked.map(([source, destination]) => ({ source, destination, permanent: false })),
  ],
};

export default nextConfig;
