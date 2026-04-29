# Standard PR Review

Review every PR strictly against the rules below. Be critical, not lenient.
A violation is a rejection — do not suggest it as optional feedback.

Reference: **AGENTS.md** for architecture, naming, and convention details.

---

## 1. Architecture

- [ ] New files are in the correct `_lib/` sub-folder (`components/`, `hooks/`, `models/`, `permissions/`, `utils/`, `constants/`, `translations/`).
- [ ] No new `model/` (singular), `constant/` (singular), or misspelled `permessions/` folders — use plural forms.
- [ ] No cross-module relative imports (`../../`). All cross-module imports use the correct path alias.
- [ ] `page.tsx` files are thin — they render one component from `_lib/components/` and contain no logic.
- [ ] Every new protected page has all 5 required pieces: route constant, permission key, permission function, page guard, registration in `route-guards.ts`.
- [ ] No new `schemas/` folder at the `_lib/` root — Zod schemas go in `_lib/utils/`.
- [ ] No use of the stale `@emails/*` alias.

## 2. Naming

- [ ] All folders and files are `kebab-case`.
- [ ] Component files match their parent folder name (e.g., `kb-badge/kb-badge.tsx`).
- [ ] Exported component names are PascalCase.
- [ ] Hook files are `use-*.ts` (or `.tsx` only if the hook returns JSX).
- [ ] Model files use the correct suffix: `.interface.ts`, `.type.ts`, `.enum.ts`.
- [ ] Permission files follow `[module].[sub-feature].permissions.ts` — check for typos.
- [ ] Guard files are at `_guards/guard.ts` inside the page folder.

## 3. TypeScript

- [ ] No `any` anywhere.
- [ ] Every exported function has an explicit return type.
- [ ] No unused variables without a `_` prefix.
- [ ] No `@ts-ignore` or `@ts-expect-error` without a code comment explaining why.

## 4. Code Style

- [ ] No `console.log` or `console.error`.
- [ ] No `debugger`.
- [ ] No `var` — only `const` and `let`.
- [ ] Blank line before every `return` statement.
- [ ] Blank line before every `function` declaration.
- [ ] Blank line after the import block.
- [ ] File does not exceed 500 lines (excluding comments).
- [ ] No `<img>` elements — only `<Image />` from `next/image`.
- [ ] No raw `<a>` tags for internal navigation — only `<Link />`.

## 5. React & Next.js

- [ ] No manual `useMemo`, `useCallback`, or `React.memo` — React Compiler handles this.
- [ ] `'use client'` is only added when the component actually uses hooks, events, or browser APIs.
- [ ] `params` and `searchParams` are awaited (`await props.params`) in page/layout components.
- [ ] No `"use cache"` directive — not used in this codebase.
- [ ] No `next lint` script usage — lint is `npx eslint .`.

## 6. Data Fetching

- [ ] Client-side data fetching uses `useKbFetch` — not raw `fetch()` or `axios`.
- [ ] Server-side data fetching uses `fetchServerApi` — and is not called from a client component.
- [ ] `useKbFetch` used directly in a component is only acceptable when the result is consumed as-is (`data`, `isLoading`) with no additional logic, calculations, or shaping. If any logic follows the call, it must be extracted to a hook in `_lib/hooks/`.
- [ ] Every data-fetching hook has a corresponding skeleton component rendered by the consumer component on `isLoading`.

## 7. Forms

- [ ] Forms use `react-hook-form` + `zod` v4.
- [ ] Zod schemas live in `_lib/utils/` as `*.schema.ts` (or `*.schema.tsx` if JSX is present).
- [ ] The `@hookform/resolvers` zodResolver is used — not manual validation.

## 8. Permissions

- [ ] `KbProtected` is used for conditional rendering — not manual `if (user.permissions.includes(...))` inline checks.
- [ ] `isVisible` is used when combining multiple conditions (permissions + user type + settings).
- [ ] `requiredPermissions` / `requiredRoles` is used for single-dimension checks.
- [ ] No routing logic is inlined in components — it belongs in route constant functions.

## 9. i18n

- [ ] All user-visible strings come from `useTranslations()` — no hardcoded English strings in JSX.
- [ ] New translation keys are added to both `en.json` and `ar.json`.
- [ ] Translation namespace matches the module's `_lib/translations/` file.

## 11. Logic Separation — Critical

This section is the strictest in the review. Every item below is a hard rejection.

- [ ] No function is defined inside a component body that performs business logic, data transformation, calculations, or formatting — it must be in `_lib/utils/`.
- [ ] `useKbFetch` inside a component is only acceptable when the result is consumed as-is (`data`, `isLoading`) with no additional logic — if any logic, calculation, or shaping follows the call, it must be extracted to a hook in `_lib/hooks/`. `fetchServerApi` must never be called from a client component.
- [ ] No `useState` inside a component for anything beyond trivial local UI state (modal open flag, active tab). Any state tied to data, user actions, or business logic belongs in a hook.
- [ ] No `useEffect` of any kind inside a component — all effects live in hooks.
- [ ] No inline data mapping or transformation inside JSX (e.g., `data.map(item => ({...item, label: ...}))`) — extract to a util function.
- [ ] No event handler defined inline in a component that contains business logic — the logic must be in a hook, the component only passes the callback.
- [ ] Hooks do not contain unmanaged side effects or business logic that has no dependency on React state or lifecycle — that belongs in `_lib/utils/`. Hooks may return JSX or React nodes when the pattern requires it.
- [ ] Utils contain no React hook calls and no side effects — they are pure functions only.

## 10. Imports

- [ ] No dead exports (`import/no-unused-modules` — every export must be consumed).
- [ ] No duplicate exports.
- [ ] Private package `@bloovo/web-core` is imported from its published sub-paths (e.g., `@bloovo/web-core/hooks`, `@bloovo/web-core/models`, `@bloovo/web-core/ui`) — not from the root.
