# AGENTS.md

## Project Overview

Next.js 16 App Router application (KABI/hyrdd) — multilingual HR/recruitment platform using React 19, Mantine 8, `next-intl`, SWR, and `@bloovo/web-core` (private GitHub Package). Supports English and Arabic (RTL).

## Architecture

- **Route groups under `src/app/[locale]/`**: `(protected)` = authenticated, `(core-adapter)` = shared lib, `(theme)` = theming, `(errors)` = error pages, `(notifications)` = notification system, `auth/` = login, `public/` = public pages, `files/` = file download/view, `settings/` = public settings (separate from protected settings)
- **Module structure**: Each feature module (jobs, settings, dashboard, etc.) has `_lib/` with `components/`, `constants/`, `hooks/`, `models/`, `permissions/`, `translations/`, `utils/`
- **Path aliases**: `@jobs/*`, `@settings/*`, `@users/*`, `@core-adapter/*`, `@theme/*`, `@auth/*`, `@admin/*`, `@search/*`, `@dashboard/*`, `@folders/*`, `@agency/*`, `@career/*`, `@multi-employer/*`, `@system-admin/*`, `@graduates/*`, `@company/*`, `@files/*`, `@errors/*`, `@notifications/*`, `@public-module/*`, `@locale/*`, `@app/*`, `@providers/*`, `@/*`, etc. — defined in `tsconfig.json` `paths`. Always use these aliases, never relative paths across modules.
- **API proxy**: `/be-api/*` rewrites to backend via `next.config.mjs` rewrites (uses `NEXT_PUBLIC_INTERNAL_API_SERVER`). Cookie management via `/next-api/cookie` route (`src/app/next-api/cookie/route.ts`).
- **Provider hierarchy** (in `layout.tsx`): `NextIntlClientProvider` → `FetchAdapters` → `SettingsProvider` → `KbAppBroadcastListener` → `DirectionProvider` → `SocketProvider`

## Permission & Guards System

Every protected page needs: (1) route constant in `_lib/constants/routes.constants.ts`, (2) permission constant in `user-permissions.constant.ts`, (3) permission function returning `IKbProtectedItem` in `_lib/permissions/`, (4) guard function in `_guards/guard.ts`, (5) registration in `_lib/route-guards.ts`. Use `<KbProtected {...PERMISSIONS.fn({user})} >` for conditional UI. Use `requiredPermissions` for simple checks; use `isVisible` only when combining multiple conditions (permissions + user type + settings).

## Commands

- `npm run dev` — start dev server
- `npm run build` — syncs translations then builds with webpack (`next build --webpack`). Requires `NEXT_PUBLIC_API_SERVER` and `NEXT_PUBLIC_INTERNAL_API_SERVER` env vars.
- `npm run lint` — ESLint via flat config (`eslint.config.js`)
- `npm test` — Jest (currently `--passWithNoTests`)
- `npm run sync-translations` — generates `synced-translations-payload.json` from `scripts/generate-synced-translation.ts`

## Key Conventions

- **No `console.log`** — ESLint rule `no-console: error`
- **No `any`** — `@typescript-eslint/no-explicit-any: error`
- **Explicit return types** — `explicit-module-boundary-types: error`
- **Max 500 lines per file** (excluding comments)
- **Unused vars**: prefix with `_` to ignore (`argsIgnorePattern: ^_`)
- **Blank lines required** before `return`, before `function` declarations, after imports, after directives
- **Skeleton loaders mandatory** for all data-fetching components
- **List pages** use `KbPrimaryListLayout` from `@theme/_lib/components/`
- **Route constants**: use function-based routes when logic depends on user type — never inline conditional routing in components
- **i18n**: use `useTranslations('Namespace')` from `next-intl`. Translations live in each module's `_lib/translations/`
- **Data fetching**: SWR for client-side; `kbFetch`/`fetchServerApi` from `@core-adapter/_lib/utils/fetch` for server-side
- **Forms**: `react-hook-form` + `zod` (resolver via `@hookform/resolvers`)
- **Private package**: `@bloovo/web-core` requires `.npmrc` with GitHub token (see README)

## Files to Know

- `next.config.mjs` — API rewrites, image domains, React Compiler enabled (`reactCompiler: true`), stale times config, `optimizePackageImports`
- `src/app/[locale]/(core-adapter)/_lib/` — shared components, hooks, utils used across all modules
- `src/providers/current-user-provider.tsx` — user auth context (`useCurrentUserContext()`)
- `src/i18n/` — i18n config, locale routing (`locales: ['en', 'ar']`, prefix: `always`)
- `src/socket/` — Socket.IO client setup and channel constants

