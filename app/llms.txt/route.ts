// A plain summary of the company for language models, built from the same data as the pages.
import { getPosts } from "@/lib/content/blog";
import { getCatalog } from "@/lib/content/catalog";
import { company, founder } from "@/data/company";
import { brand, description, email, phone, siteUrl } from "@/data/site";

export const dynamic = "force-static";

const list = (items: [name: string, path: string, text: string][]) => items.map(([name, path, text]) => `- [${name}](${siteUrl}${path}): ${text}`).join("\n");

export async function GET() {
  const posts = await getPosts();
  const { apps, products, projects, services } = await getCatalog();
  const body = `# ${brand}

> ${description}

## Key facts

- Founded: ${company.foundingDate.slice(0, 4)}
- Founder and CEO: ${founder.name}
- Address: ${company.address.street}, ${company.address.locality}, ${company.address.region} ${company.address.postalCode}, India
- Email: ${email}
- Phone: ${phone}

## Services

${list(services.map((s) => [s.name, `/services/${s.slug}`, s.short]))}

## Products

${list(products.map((p) => [p.name, `/products/${p.slug}`, p.summary]))}

## Android apps

${list(apps.map((a) => [a.name, `/apps/${a.slug}`, a.summary]))}

## Client projects

${list(projects.map((p) => [p.name, `/projects/${p.slug}`, p.summary]))}

## Articles

${list(posts.map((p) => [p.title, `/blog/${p.slug}`, p.excerpt]))}

## Contact

- [Start a project](${siteUrl}/start-project)
- [Contact](${siteUrl}/contact)
- [Nitheesh Rajendran, founder and CEO](${siteUrl}/about/nitheesh-rajendran)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
