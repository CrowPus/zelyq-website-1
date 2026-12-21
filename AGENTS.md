# Project instructions

Notes for the coding agent about *this* project. Edit this file — keep it short — and every
session reads it before it starts work. It wins over the agent's general defaults; it does not
override what you actually ask for in a message.

## Stack

Next.js 16 (App Router, Server Components, Server Actions, Turbopack) + React 19 + TypeScript
(strict) + Tailwind CSS v4, with a design system already in place:

- **Routes** in `src/app`: `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`,
  `route.ts`. Root `loading`, `error`, `not-found`, `sitemap`, `robots`, `manifest`,
  `opengraph-image` and `/api/health` are already there.
- **Tokens** in `src/app/globals.css`: every colour has a role (`background`, `foreground`,
  `card`, `primary`, `secondary`, `muted`, `accent`, `destructive`, `border`, `input`, `ring`,
  `chart-1…5`, `sidebar-*`), light and dark, plus `--radius` and `--font-sans` (Inter). Use the
  roles in classes, never a raw colour. Give the app its identity there, once.
- **Components** in `src/components/ui/` (shadcn/ui, new-york), including `sidebar` for
  dashboards and `field` for forms. Toasts: `import { toast } from "sonner"`. Icons: `lucide-react`.
- **The app's name, description and address** in `src/config/site.ts`: titles, social previews
  and the sitemap read them.
- **Forms**: Server Actions validated with Zod, using `parseForm` / `FormState` from
  `src/lib/forms.ts` and `useActionState` in the form.

## Conventions

- Server Components by default. `"use client"` only on the smallest component that needs state,
  effects, handlers or the browser — never on a page or layout.
- Read a page's data in the page (`await`), not with `useEffect`. `params` and `searchParams`
  are Promises: `const { slug } = await params` (types: `PageProps<"/blog/[slug]">`).
- Every page exports `metadata` with a title and description. New public pages go in the sitemap.
- `next/link` for internal links, `next/image` for pictures.
- Components in `src/components/`, one per file, named like the file. Logic that computes
  something lives in `src/lib/` with a `*.test.ts` beside it (`npm test`).
- Before calling something done: `npm run typecheck` and `npm run build`.
- `src/proxy.ts` (not `middleware.ts`) for redirects that run before a page.

## Dark mode

next-themes puts a `dark` class on `<html>` before first paint, following the OS until the
person picks. `src/components/theme-toggle.tsx` is ready: add it only when asked, then click it in
the preview and check the page changes.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
