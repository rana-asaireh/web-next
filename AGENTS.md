# AGENTS.md

## Project Overview

Next.js 16 App Router application (KABI / hyrdd) — multilingual HR/recruitment platform.
Supports English (`en`) and Arabic (`ar`, RTL). No Pages Router exists.
All routes live under `src/app/[locale]/` managed by next-intl.

---

## Tech Stack (verified from package.json)

| Package | Version |
|---|---|
| Next.js | 16.2.3 |
| React | 19.2.5 |
| TypeScript | 6.0.2, strict |
| Mantine | 8.3.15 |
| next-intl | 4.9.1 |
| SWR | 2.4.1 |
| react-hook-form | 7.72.0 |
| zod | 4.3.6 |
| @hookform/resolvers | 5.2.0 |
| @bloovo/web-core | 7.8.1 (private GitHub Package) |
| @tabler/icons-react | 3.31.0 |
| socket.io-client | 4.8.1 |
| dayjs | 1.11.20 |

---

## Key Framework Behaviors (Next.js 16)

- **App Router only.** No Pages Router. No `pages/` directory.
- **`params` and `searchParams` are async.** Always `await props.params` before destructuring.
- **No `next lint`.** Use `npx eslint .` (script: `npm run lint`).
- **Turbopack** is the default for `next dev`. Production builds use explicit `next build --webpack`.
- **`proxy.ts`** at `src/proxy.ts` is the middleware (Next.js 16 replaces `middleware.ts` with `proxy.ts`). Handles next-intl routing, auth redirects, and API call interception.
- **React Compiler** is enabled (`reactCompiler: true` in `next.config.mjs`). Do not manually add `useMemo`/`useCallback` — the compiler handles memoization.
- **Caching**: `staleTimes` set to `dynamic: 30s`, `static: 180s`. The `"use cache"` directive is not used — caching is handled at the SWR/staleTime level only.
- **API proxy**: `/be-api/*` rewrites to `NEXT_PUBLIC_INTERNAL_API_SERVER` via `next.config.mjs` rewrites.

---

## Architecture

### Route Group Map

```
src/app/[locale]/
├── (core-adapter)/_lib/     # Cross-module shared layer (components, hooks, utils, fetch, models)
├── (protected)/             # All authenticated feature modules
│   ├── (users)/             # User-type wrapper — does NOT appear in URL path
│   │   ├── admin/           # Admin user pages
│   │   └── jobseeker/       # Jobseeker pages
│   ├── agency/
│   ├── career-fair-events/
│   ├── company/
│   ├── dashboard/
│   ├── folders/
│   ├── graduates/
│   ├── jobs/
│   ├── multi-employer/
│   ├── search/
│   ├── settings/
│   └── system-admin/
├── (theme)/_lib/            # Mantine theme config, main layout, side nav, header, footer
├── (errors)/                # 404 and error boundary pages
├── (notifications)/_lib/    # Notification menu UI and data hooks
├── auth/                    # Login and auth _lib (guards, route constants, utils)
├── files/                   # File preview/download routes
├── public/                  # Public-facing pages (no auth required)
└── settings/                # Public settings page (separate from protected settings)

src/app/next-api/cookie/     # Internal Next.js route for cookie read/write
src/i18n/                    # next-intl config: i18n-config.ts, request.ts, routing.ts
src/providers/               # current-user-provider, settings-provider, socket-provider
src/socket/                  # Socket.IO client (socket.ts) and channel constants
src/proxy.ts                 # Middleware: auth, locale routing, API interception
```

### Standard Module `_lib/` Structure

Every feature module under `(protected)/` follows this layout. Use plural folder names:

```
_lib/
├── components/         # React components, each in its own kebab-case subfolder
├── constants/          # apis.ts, routes.constants.ts, and other named constants
├── hooks/              # Custom hooks, sub-grouped by feature if large
├── models/             # Interfaces (.interface.ts), types (.type.ts), enums (.enum.ts)
├── permissions/        # Permission factory functions returning IKbProtectedItem
├── translations/       # en.json, ar.json — next-intl namespace files
├── utils/              # Pure functions, Zod schemas (.schema.ts / .schema.tsx)
└── route-guards.ts     # Aggregates all page guards into a single IGuards object
```

### Provider Hierarchy (from `src/app/[locale]/layout.tsx`)

```
NextIntlClientProvider
  └── FetchAdapters
        └── SettingsProvider
              ├── KbAppBroadcastListener   ← standalone component, not a wrapper
              └── DirectionProvider
                    └── SocketProvider
                          └── {children}
                          └── <Notifications />
```

---

## Path Aliases

All defined in `tsconfig.json`. **Always use aliases — never relative paths across modules.**

| Alias | Resolves to |
|---|---|
| `@/*` | `src/*` |
| `@app/*` | `src/app/*` |
| `@providers/*` | `src/providers/*` |
| `@public/*` | `public/*` |
| `@locale/*` | `src/app/[locale]/*` |
| `@auth/*` | `src/app/[locale]/auth/*` |
| `@core-adapter/*` | `src/app/[locale]/(core-adapter)/*` |
| `@theme/*` | `src/app/[locale]/(theme)/*` |
| `@errors/*` | `src/app/[locale]/(errors)/*` |
| `@notifications/*` | `src/app/[locale]/(notifications)/*` |
| `@users/*` | `src/app/[locale]/(protected)/(users)/*` |
| `@admin/*` | `src/app/[locale]/(protected)/(users)/admin/*` |
| `@jobs/*` | `src/app/[locale]/(protected)/jobs/*` |
| `@settings/*` | `src/app/[locale]/(protected)/settings/*` |
| `@dashboard/*` | `src/app/[locale]/(protected)/dashboard/*` |
| `@search/*` | `src/app/[locale]/(protected)/search/*` |
| `@agency/*` | `src/app/[locale]/(protected)/agency/*` |
| `@company/*` | `src/app/[locale]/(protected)/company/*` |
| `@folders/*` | `src/app/[locale]/(protected)/folders/*` |
| `@graduates/*` | `src/app/[locale]/(protected)/graduates/*` |
| `@career/*` | `src/app/[locale]/(protected)/career-fair-events/*` |
| `@multi-employer/*` | `src/app/[locale]/(protected)/multi-employer/*` |
| `@system-admin/*` | `src/app/[locale]/(protected)/system-admin/*` |
| `@files/*` | `src/app/[locale]/files/*` |
| `@public-module/*` | `src/app/[locale]/public/*` |

---

## Naming Conventions

| Item | Convention | Example |
|---|---|---|
| Folders | `kebab-case` | `admin-users-list/`, `kb-badge/` |
| Component files | `kebab-case.tsx`, filename mirrors folder | `kb-badge/kb-badge.tsx` |
| Exported component | PascalCase | `export const KbBadge = ...` |
| Hook files | `use-*.ts` (`.tsx` only if returns JSX) | `use-admin-users-list.ts` |
| Model files | `kebab-case.interface.ts` / `.type.ts` / `.enum.ts` | `user-data.interface.ts` |
| Schema files | `kebab-case.schema.ts` (`.schema.tsx` if contains JSX) | `job-submit-schema.ts` |
| Permission files | `[module].[sub-feature].permissions.ts` | `jobs.interviews.permissions.ts` |
| Constants files | `routes.constants.ts`, `apis.ts`, `[feature].constants.ts` | |
| Translation files | `en.json`, `ar.json` | |
| Page guard files | `_guards/guard.ts` inside the page folder | `agency/list/_guards/guard.ts` |

---

## Code Rules (enforced by ESLint + Prettier — all are errors)

- **No `console.log`** — `no-console: error`
- **No `any`** — `@typescript-eslint/no-explicit-any: error`
- **Explicit return types** on all exported functions — `explicit-module-boundary-types: error`
- **No unused vars** — prefix intentionally unused params with `_`
- **Max 500 lines per file** (comments excluded)
- **Blank line required** before every `return`, before every `function` declaration, after import blocks, after directives
- **No `var`** — use `const` or `let`
- **No `<img>` elements** — use Next.js `<Image />`
- **No `<a>` tags** for internal nav — use Next.js `<Link />`
- **`import/no-unused-modules: error`** — every export must be consumed
- **Prettier**: tabs (width 4), single quotes, no trailing commas, `printWidth: 120`, no bracket spacing (`{foo}` not `{ foo }`)

---

## Permission & Guards System

Every protected page requires all five of these:

1. **Route constant** in `_lib/constants/routes.constants.ts`
2. **Permission key** in the relevant `user-permissions.constant.ts`
3. **Permission function** in `_lib/permissions/[module].permissions.ts` — returns `IKbProtectedItem`
4. **Page guard** in `[page-folder]/_guards/guard.ts` — returns `boolean`
5. **Registration** in `_lib/route-guards.ts` — added to the module's `IGuards` object

### Permission function shape

```ts
export const JOBS_PERMISSIONS = {
	canViewJobsPage: ({user, websiteSettings}: {...}): IKbProtectedItem => {
		return {isVisible: boolean};
		// optionally: requiredPermissions, requiredRoles, allowedUserTypes
	}
};
```

### Conditional UI rendering

```tsx
// Complex condition (permissions + settings + user type)
<KbProtected isVisible={JOBS_PERMISSIONS.canViewJobsPage({user, websiteSettings}).isVisible}>
	<Component />
</KbProtected>

// Simple permission check only
<KbProtected requiredPermissions={['view_jobs']}>
	<Component />
</KbProtected>
```

Use `isVisible` when combining multiple conditions. Use `requiredPermissions` / `requiredRoles` for single-dimension checks.

---

## i18n

- Locales: `['en', 'ar']`. Prefix mode: `always` (e.g., `/en/jobs`, `/ar/jobs`).
- Default locale: reads `NEXT_LOCALE` cookie, falls back to `en`.
- Translation files: `en.json` and `ar.json` in each module's `_lib/translations/`.
- Client components: `const t = useTranslations('NamespaceName')` from `next-intl`.
- Arabic RTL is handled automatically by `DirectionProvider` in the root layout.

---

## Data Fetching

### Client-side — `useKbFetch`

```ts
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';

const {data, isLoading, error} = useKbFetch<MyType>({
	url: '/be-api/endpoint',
	shouldHitApi: true
});
```

Wraps SWR with `keepPreviousData: true`. Use this for all client-side GET requests.

### Server-side — `fetchServerApi`

```ts
import {fetchServerApi} from '@core-adapter/_lib/utils/fetch';

const data = await fetchServerApi<MyType>({url: '/endpoint'});
```

**Never use `fetchServerApi` in client components.** It is server-only.

---

## Forms

- `react-hook-form` + `zod` v4 for all forms.
- Use `@hookform/resolvers` zodResolver.
- Shared helper: `useZodForm` from `@core-adapter/_lib/hooks/use-zod-form`.
- Zod schemas live in `_lib/utils/` as `*.schema.ts` (or `*.schema.tsx` if the file contains JSX).

---

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server (Turbopack default) |
| `npm run build` | Sync translations → `next build --webpack` |
| `npm run lint` | `npx eslint .` via flat config |
| `npm test` | Jest with `--passWithNoTests` |
| `npm run sync-translations` | Generates `synced-translations-payload.json` |

Build requires `NEXT_PUBLIC_API_SERVER` and `NEXT_PUBLIC_INTERNAL_API_SERVER` env vars.

---

## Key Files

| File | Purpose |
|---|---|
| `src/proxy.ts` | Middleware: locale routing, auth redirects, API interception |
| `src/app/[locale]/layout.tsx` | Root layout: provider hierarchy, Mantine styles, fonts, RTL |
| `next.config.mjs` | API rewrites, React Compiler, image domains, stale times, optimizePackageImports |
| `src/app/[locale]/(core-adapter)/_lib/utils/fetch.ts` | `fetchServerApi` — server-only fetch |
| `src/app/[locale]/(core-adapter)/_lib/hooks/use-kb-fetch.ts` | `useKbFetch` — client SWR wrapper |
| `src/providers/current-user-provider.tsx` | `useCurrentUserContext()` — user auth context |
| `src/i18n/routing.ts` | Locale routing definition |
| `src/socket/socket.ts` | Socket.IO client instance |
| `eslint.config.js` | Flat ESLint config |
| `tsconfig.json` | TypeScript config + all path aliases |

---

## Known Technical Debt (do not replicate)

- `(core-adapter)/_lib/` uses singular `model/`, `constant/`, `permessions/` (typo) — correct form is `models/`, `constants/`, `permissions/`.
- `(theme)/_lib/` uses singular `model/` — same drift.
- `jobs/_lib/` has a top-level `schemas/` folder — Zod schemas belong in `utils/`.
- `@emails/*` alias in `tsconfig.json` has no matching directory — stale, do not use.
- Two permission filename typos: `jobs.job-templete.permissions.ts`, `settings.alert-templates.permssions.ts`.
