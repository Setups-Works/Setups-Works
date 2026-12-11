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

## Admin panel

Sign in at `/sw-admin` (the old `/admin` address redirects to the home page). Set these in the server environment, for example `.env.local`:

| Variable | What it is |
| --- | --- |
| `ADMIN_EMAIL` | Sign-in email |
| `ADMIN_PASSWORD` | Sign-in password (changing it signs everyone out) |
| `ADMIN_SECRET` | Long random string that signs the session cookie |
| `ADMIN_DATA_DIR` | Optional. Folder for saved data, default `.data/` |
| `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` | Optional. Send an email for each enquiry or application |

What it manages: enquiries and internship applications (status, notes, rating, resumes, CSV export), blog articles
(draft or publish), products, apps, services and projects (an edit replaces the built-in entry from `data/`, new entries
are added, deletes hide), images, hiring settings, an activity log and a JSON backup.

Data is stored as JSON files in the data folder, so the host needs a disk that persists (a VPS or a Docker volume).
A serverless host such as Vercel has a read-only disk: use a database there before relying on the panel.

### Deploying the admin on Vercel

Vercel runs the site on serverless functions with a read-only disk, so the admin keeps its data in a MongoDB database (Atlas has a free tier).

1. Create a database and a user in MongoDB Atlas, and under Network Access allow `0.0.0.0/0` (Vercel's addresses change).
2. In Vercel, open the project, then Settings, then Environment Variables, and add `ADMIN_MONGODB_URI`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_SECRET` (a long random string), and optionally `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`.
3. Redeploy. The dashboard shows "Storage is writable (MongoDB database)" when it works.

Without `ADMIN_MONGODB_URI` the admin uses local files in `.data/`, which is what you want for development.
