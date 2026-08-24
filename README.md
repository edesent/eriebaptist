# Erie Baptist Church — website

The website for **Erie Baptist Church**, 301 South Butler St., Erie, Kansas 66733.
*An Independent, Fundamental, Soul-Winning, KJV Bible-Believing Church.*

Built and maintained by Elijah Desent — https://www.elijahdesent.com

---

## Read this before you edit (for humans and AI assistants alike)

**This is Next.js 16 with the App Router and Tailwind CSS v4.** Several
conventions changed from earlier versions. If you write Next.js 13/14 code here,
the type check fails and the deploy is blocked — the site keeps serving the last
good build, so it looks like nothing happened.

| Thing | How it works in this repo |
| --- | --- |
| Framework | Next.js **16.2** (App Router, Turbopack). Not the Pages Router. |
| Dynamic route params | `params` is a **Promise** — `const { slug } = await params;` |
| `searchParams` | Also a **Promise** — must be awaited. |
| Styling | **Tailwind v4**. There is no `tailwind.config.js`. Colours and fonts are declared in `@theme inline { … }` at the top of `src/app/globals.css`. |
| Custom CSS classes | Must go inside `@layer components { … }`, or they will beat every Tailwind utility and you will get dark text on dark plates. |
| Fonts | **Self-hosted** in `src/fonts/*.woff2`, loaded with `next/font/local`. Do **not** switch to `next/font/google` — it downloads at build time and a network blip on the build server kills the whole deploy. |
| Images | `next/image` with files in `public/photos/`. |
| Deploy | Push to `main` → Vercel builds and deploys automatically. |

## Where the content lives

Almost all editable text is in **one file**: [`src/lib/site.ts`](src/lib/site.ts).

| What you want to change | Where |
| --- | --- |
| Address, phone, Facebook link, tagline | `site` object |
| Service days and times | `services` |
| Pastor and deacons | `leaders` |
| First-visit questions | `visitFaq` |
| Ministries (title, photo, description) | `ministries` |
| Gallery photos and their alt text | `gallery` |
| Missionary list by region | `missions` |
| Statement of faith | `beliefs` |
| Header / footer menu | `nav` |

Page-specific prose lives in the page file itself, e.g. `src/app/about/page.tsx`.

Photos go in `public/photos/`. Always add real alt text — it is what a screen
reader announces and what Google reads.

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # must pass before pushing
```

## Going live (do these when the church's own domain is ready)

The site is currently a **preview**. Two things flip it to live:

1. **Set `NEXT_PUBLIC_SITE_URL`** in the Vercel project to
   `https://www.eriebaptistchurch.com`. That single variable switches
   `robots.txt` from *disallow everything* to *allow*, and fixes every
   canonical URL and the JSON-LD `url`. The logic is `isDemo` in
   `src/lib/site.ts`.
2. **Attach the domain** in Vercel → Settings → Domains.

Verify afterwards with `curl -s https://<domain>/robots.txt` — it should no
longer say `Disallow: /`.

## Switching on the contact form

`src/app/api/contact/route.ts` relays the contact form into the church's Slack
channel. It needs one environment variable in Vercel:

```
CHAT_API_KEY=<key for this church's site from the website-chat backend>
```

Until it is set, the form politely tells visitors to phone the church instead —
it never silently swallows a message.

## Conventions worth keeping

- **No raw email addresses anywhere on the site.** Published addresses get
  harvested by spam scrapers. Route people to `/contact` instead. The
  missionary list deliberately omits the email addresses that were on the old
  site for the same reason.
- **Real photos only.** No AI-generated or AI-upscaled imagery.
- **Keep it light.** Cream and white pages with navy and gold accents. Dark
  navy plates are used sparingly — a couple of bands and the footer. Subpage
  mastheads stay light on purpose.
- **The map is click-to-load** (`src/components/MapCard.tsx`). A live Google
  Maps iframe hijacks page scrolling, so it only mounts when a visitor asks.
