# Zelyq-website

Built with Zelyq. Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 and shadcn/ui.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # route types, then TypeScript
npm test           # unit tests (Vitest)
npm run build && npm start
```

The Zelyq preview runs the dev server for you and gives it its port.

The deploy pipeline installs with **pnpm 9.15.0** from `pnpm-lock.yaml` (`pnpm install --frozen-lockfile`).
After adding or upgrading a package, update that lockfile too, or the pipeline stops at its first check:

```bash
npx pnpm@9.15.0 install   # rewrites pnpm-lock.yaml
```

The pipeline then runs `node scripts/check-dist.mjs` after the build (every page has a title, a
description, a canonical address on zelyq.dev and one main heading; every language has the same
pages; no inside link is broken), and builds the `Dockerfile` into the image: Next's standalone
server on port 80, with `/healthz` for the servers' health checks.

- `src/app` — the routes: each `page.tsx` is a page, `route.ts` an API endpoint.
- `src/components/ui` — the design system's components; `src/app/globals.css` — its tokens.
- `src/config/site.ts` — the app's name, description and address, used for SEO and sharing.
- `/api/health` — answers while the app is up.

Copy `.env.example` to `.env.local` for local settings.

## Pricing

No price is in this repository. `/pricing` reads the plans and the pricing questions from
Zelyq Accounts (`accounts.zelyq.dev/public/plans` and `/public/faq`, in the page's language),
and rebuilds with fresh ones at most once an hour (`src/lib/plans.ts`). Change a price in
Accounts and the site follows. If Accounts can't be reached, the page says so and shows no prices.

The raw data is also served as the old site did, for the deploy checks and anyone who wants it:
`/plans-source`, `/faq-source` and `/legal-source/<text>` (e.g. `imprint`), each `?lang=de` etc.

## Legal texts

Written in the Zelyq admin and published by Zelyq Accounts (`accounts.zelyq.dev/legal/<text>`, in
English and German); this site only shows them, as the old one did (`src/lib/legal.ts`). Pages:
`/<lang>/legal` and `/<lang>/legal/<text>` — German pages show the German text, every other language
the English one, with a note. Changes in the admin appear within an hour. The build stops if a text
can't be read, so a legal page is never published empty. `/impressum`, `/datenschutz`, `/agb`,
`/imprint`, `/privacy` and `/terms` lead to them.

## The hero's composer

Drawn like the app's "What will you build today?" box (typing developer ideas, Zelyq's stacks from
`src/content/stacks.ts`), but it is one link: clicking into it to write goes to sign-up on Zelyq
Accounts, which then sends the new account into the app (`src/lib/start.ts`). Nothing typed on the
website is carried over, so the app needs no change for it.

## Privacy and cookies

As on the old site (`src/lib/consent.ts`, `src/components/privacy.tsx`). Which ad-measuring tools run
(Google Ads, Meta, LinkedIn, X) is switched on in the admin (Zelyq → Website) and read at
`/tracking-source`. With none on, the site sets no tracking cookies and shows a one-time
"No tracking here" note. With any on, it shows a consent card (accept and reject equally easy);
nothing loads before a yes, and "Privacy settings" in the footer changes or withdraws the choice.
Stored on the visitor's device: `zelyq.consent` (the choice), `zelyq.privacy-note` (note closed),
`zelyq.theme` (light/dark) — keep the Cookie policy in the admin in step with this list.

## Documentation

The docs (`/docs`, English only) are Markdown files in `src/content/docs/`, one per page. To add a page,
write `src/content/docs/<name>.md` and give it a place in `src/content/docs-nav.ts`.

- The first lines hold `title` and `description`. Headings start at `##`.
- A code block names its language, and its file with `title=".env"` after it.
- Callouts are GitHub's: `> [!NOTE]`, `[!TIP]`, `[!WARNING]`, `[!CAUTION]`.
- `:::steps` (each step starts with `### `), `:::tabs` (each tab starts with `@tab Name`) and `:::cards`
  (a list of `- [Title](/docs/page) — what it is`) end with `:::`.
- Link to other pages as `/docs/<name>#<heading>`. `npm test` fails on a link or heading that does not exist.

Each page is also plain Markdown at `/docs/md/<name>.md`, listed in `/llms.txt` for AI tools, and the docs MCP server at `/mcp` (`src/lib/docs/mcp.ts`) lets AI tools search
and read them. `server.json` describes that server for the MCP Registry (registry.modelcontextprotocol.io): after a
change to the tools, raise `version` there and in `src/lib/docs/mcp.ts`, then run `mcp-publisher publish` again. The search index
(`/docs/search.json`) is made with the build. The facts come from Zelyq's own repository (`docs/`, `.env.example`
and the code): when Zelyq changes, change the page here too.

## Languages

The marketing pages (home, features, integrations, pricing, changelog, roadmap, community) exist in
English, Français, Deutsch, Español, Português (Brasil), 简体中文, हिन्दी, Italiano and 日本語.
Every language has its own prefix: `/en`, `/fr`, `/de`, … `/` sends visitors to the language their
browser asks for (English otherwise), and an address without a language (`/pricing`) goes to its
English page. The docs are English only, at `/docs`.

The English text is the key: write `t("Some sentence.")` in a page or component, or plain
English in `src/content/*`. Then:

```bash
npm run i18n:keys     # collects every string into src/locales/_strings.json
npm run i18n:sync -- fr de es pt zh hi it ja   # renumbers raw files; new strings become "TODO: …"
# replace each TODO line in src/locales/raw/<lang>.txt with its translation
npm run i18n:build -- fr de es pt zh hi it ja   # writes src/locales/<lang>.json
npm test              # fails if any string is untranslated or a {placeholder} is lost
```

Product terms (Deployments, Sign in, Vault…) take the app's own wording from
`src/locales/app-terms.json`. To refresh it, run the build with
`APP_LOCALES=/path/to/Zelyq/apps/web/src/locales`.

Translations to review: native speakers, please open a pull request against
`src/locales/raw/<lang>.txt`.
