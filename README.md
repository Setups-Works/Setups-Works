# Setups Works website

Next.js (App Router) + TypeScript.

```bash
npm run dev        # local server
npm run build      # production build, includes the type check
npm run typecheck  # types only
```

## Pages

`/`, `/products`, `/apps`, `/services`, `/projects`, `/contact`, and a detail page for each
product, app, service and project.

## Editing content

All text lives in `data/`. Adding an entry to one of these lists creates its card and its page.

| File | Content |
| --- | --- |
| `data/site.ts` | Brand, contact details, menu |
| `data/products.ts` | Naazhi, GetFoss, Growth, Setups Works Lab |
| `data/apps.ts` | Google Play apps |
| `data/services.ts` | Services |
| `data/projects.ts` | Client work |
| `data/process.ts` | The "How we work" steps |

The home page has two card decks: `components/sections/hero/cards.ts` (five logos) and
`components/sections/vision/cards.ts` (seven service cards). Their positions are set for those
numbers, so keep them.

## Folders

| Folder | What goes there |
| --- | --- |
| `app/` | Routes |
| `components/layout/` | Header, footer, smooth scrolling |
| `components/ui/` | Small building blocks |
| `components/motion/` | Animation wrappers |
| `components/sections/` | Page sections: `hero`, `vision`, `catalog` (card grids), `shared` |
| `hooks/`, `lib/`, `types/` | Shared logic and types |
| `styles/` | Global CSS |
| `public/` | Logos and images |
