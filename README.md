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
| Special events, dates, recaps, and event albums | `src/data/events.json` |

Page-specific prose lives in the page file itself, e.g. `src/app/about/page.tsx`.

Photos go in `public/photos/`. Always add real alt text — it is what a screen
reader announces and what Google reads.

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # must pass before pushing
node --test tests/event-calendar.test.mjs  # event dates and archiving (Node 22.18+)
```

## Events and photo albums

Edit **`src/data/events.json`** to manage the homepage event list and `/events`.
The homepage shows the next three events and links to the two most recent past
events. `/events` contains every published event, including past photo albums.
Dates are checked on each page request in **America/Chicago** (Erie, Kansas),
so an event moves into the archive after its final day without another deploy.
An event that spans several days remains upcoming/current through its end date.

Each entry has these fields:

| Field | Value |
| --- | --- |
| `id` | Unique lowercase slug, such as `tent-meeting-2026`; also used for the event link |
| `title` | Event name |
| `draft` | `true` hides the event; set to `false` once its details are confirmed |
| `startDate`, `endDate` | `YYYY-MM-DD`; use the same date for a single-day event |
| `time` | Visitor-facing time, e.g. `7:00 pm each evening`; use an empty string if not applicable |
| `location` | Confirmed venue/address |
| `description` | Invitation/details for the event |
| `recap` | Optional past-tense story; the archive uses the description when empty |
| `poster` | Optional original event banner: `{ "src": "/photos/banner.jpg", "alt": "Description of the banner" }` |
| `sourceUrl` | Optional HTTPS link to the original event announcement |
| `photos` | Array of `{ "src": "/photos/actual-file.jpg", "alt": "Description of the photo", "caption": "Optional caption" }` |

Put real event images in `public/photos/`, then list their paths in `photos`.
The archive displays the album below the recap; visitors can open full photos.
Keep past events in the JSON file so their stories and photos remain available.
Editing the JSON or adding photos still requires a normal build/deploy.

The **Tent Revival** entry contains confirmed details from the church’s Facebook
banner, with the original artwork and three photographs. Source links and date
verification are recorded in `src/data/event-sources.md`.
Draft dates may be `null`. Published entries require valid dates, a title,
description, and location, and every photo requires descriptive alt text.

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

## The two forms, the chat bubble, and where they go

Nothing on this site sends email. Both forms and the chat bubble land in the
church's **Slack channel**, which reaches a phone in seconds rather than an
inbox someone checks on Tuesday.

| Surface | Route | Lands as |
| --- | --- | --- |
| Plan a Visit (`/visit`) | `src/app/api/plan-visit/route.ts` | A "Planning a visit" post in Slack |
| Contact (`/contact`) | `src/app/api/contact/route.ts` | A "Website: …" post in Slack |
| Chat bubble (every page) | the widget in `src/app/layout.tsx` | A Slack thread you can reply to |

All three need one environment variable in Vercel:

```
CHAT_API_KEY=<this church's key from the website-chat backend>
```

Until it is set, the forms say so politely and tell visitors to phone instead —
they never silently swallow a message.

### Why both forms post through our own API route

The chat backend identifies a church by an API key. A form that posts to it
**straight from the browser** ships that key in the page, so a bot can skip the
page entirely and post to the backend directly — and every check in the form
goes with it. So the browser only ever talks to `/api/…` here, and the server
does the screening:

- a body-size cap and a per-IP rate limit, namespaced per form
- two honeypot fields and a "filled in faster than a human could" timer
- an allowlist of accepted fields, so a request can't carry anything the form
  never had
- an idempotency key, so a double-click doesn't page the church twice
- control characters stripped, and notes containing web links refused — which
  between them stop nearly all real form spam

Bots get a cheerful `{ ok: true }` and learn nothing.

The rules live in one dependency-free module, `src/lib/planVisit/validation.ts`,
so the page and the server enforce exactly the same thing. It is unit tested:

```bash
npm test
```

**The service dropdown builds itself from `services` in `src/lib/site.ts`** —
change a service time there and the form follows.

## Conventions worth keeping

- **No raw email addresses anywhere on the site.** Published addresses get
  harvested by spam scrapers. Route people to `/contact` instead. The
  missionary list deliberately omits the email addresses that were on the old
  site for the same reason.
- **Real photos only.** No AI-generated or AI-upscaled imagery.
- **Keep it light.** Cream and white pages with navy and gold accents. Dark
  navy plates are used sparingly — a couple of bands and the footer. Subpage
  mastheads stay light on purpose.
- **The map displays automatically** (`src/components/MapCard.tsx`), as requested.
  The Google Maps iframe uses native lazy loading, with no click-to-load step.
