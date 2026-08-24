# Erie Baptist Church — notes for AI assistants

Read `README.md` first. It carries the conventions that matter: Next.js 16
App Router (`params` is a Promise), Tailwind v4 with no config file, custom CSS
only inside `@layer components`, and self-hosted fonts that must not be swapped
for `next/font/google`.

Content lives in `src/lib/site.ts`. Photos live in `public/photos/` and always
need real alt text.

Run `npm run build` before you push. Vercel deploys `main` automatically, and a
failed type check leaves the previous build live — so a broken push looks like
a push that did nothing.
