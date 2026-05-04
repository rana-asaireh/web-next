# Shared Package API — `@bloovo/web-core`

> **Regenerate this file when the package version bumps.**
> Current version: **7.8.1**
>
> Sources: `src/app/[locale]/(core-adapter)/_lib/hooks/use-kb-fetch.ts`,
> `src/app/[locale]/(core-adapter)/_lib/hooks/use-infinite-scroll-data.ts`,
> `src/app/[locale]/(core-adapter)/_lib/hooks/use-zod-form.ts`,
> `src/app/[locale]/(core-adapter)/_lib/components/kb-protected/kb-protected.tsx`,
> `src/app/[locale]/(core-adapter)/_lib/utils/fetch-adapters.ts`

Import from sub-paths only. Never import from the package root.

---

## Components — `@bloovo/web-core/ui`

### `KbButton`
Primary action button. Use instead of Mantine `Button` for standard CTA actions.

### `KbPrimaryFilter`
Standard filter panel shell. Used via the local wrapper `KbPrimaryFilterWrapper` at
`@core-adapter/_lib/components/kb-primary-filter-wrapper/`.

### `KbProtected`
Permission-gated rendering. Accepts `requiredPermissions`, `requiredRoles`,
`allowedUserTypes`, and `isVisible`. **Always use the local wrapper** at
`@core-adapter/_lib/components/kb-protected/kb-protected.tsx` — it injects
`hasPermission`, `hasRole`, and `isAllowedUserTypeToPerformAction` from the user context
automatically.

---

## Hooks — `@bloovo/web-core/hooks`

### `useKbFetch<T>(payload)`
SWR-based data fetcher. **Do not call directly** — use the local wrapper
`useKbFetch` at `@core-adapter/_lib/hooks/use-kb-fetch.ts` which injects `useSWR`
and sets `keepPreviousData: true`.

Local wrapper signature:
```ts
useKbFetch<T>({
  url: string;
  options?: RequestInit;
  shouldHitApi?: boolean;   // default true — set false to skip the request
  swrOptions?: SWRConfiguration;
}): IUseKbFetchResponse<T>
// returns: { data, isLoading, error, mutate }
```

### `useInfiniteScrollData<T>(payload)`
Paginated infinite scroll over SWR. Use the local wrapper at
`@core-adapter/_lib/hooks/use-infinite-scroll-data.ts`.

Local wrapper signature:
```ts
useInfiniteScrollData<T>({
  api: string;
  isPageCollection?: boolean;   // default false
  httpOptions?: IFetchOptions;
  swrOptions?: ISWROptions;
  shouldHitApi?: boolean;        // default true
}): {
  paginatedData: T[];
  isLoadingPaginatedData: boolean;
  isInitialLoading: boolean;
  loadMoreData: () => void;
  mutateCache: () => void;
}
```

### `useError`
Standardised error state handler. Returns error state and an error setter
normalised to the app's error shape.

---

## Utils — `@bloovo/web-core/utils`

### `kbFetch`
Base fetch primitive. **Do not call directly in app code.** Use `useKbFetch` for
client-side requests or `fetchServerApi` for server-side requests.

### `prepareFormData(formData, locale, lookupType)`
Processes and converts form values into a format suitable for submission,
handling locale-specific formatting and lookup type resolution.
```ts
prepareFormData(
  formData: object | object[],
  locale: 'AR' | 'EN',
  lookupType: string
): void
```
Used internally by the form submission pipeline. Do not call directly in
component event handlers — it is invoked by the form util layer.

### `revalidateByBaseApiKeys({ keysToRevalidate, mutate })`
Invalidates SWR cache entries whose keys start with any of the given prefixes.
Use after a successful mutation to trigger refetches of affected queries.
```ts
import { useSWRConfig } from 'swr';

const { mutate } = useSWRConfig();

revalidateByBaseApiKeys({
  keysToRevalidate: string[],
  mutate: ScopedMutator,   // from useSWRConfig()
}): Promise<(unknown | undefined)[]>
```

### `showDangerToast({ message })`
Displays a Mantine error notification. Used by the global fetch error handler.

### `setSessionStorage({ name, value, withStringify })`
Wraps `sessionStorage.setItem` with optional JSON serialisation.

### `setLocalStorage({ name, value, withStringify })`
Wraps `localStorage.setItem` with optional JSON serialisation.

---

## Models — `@bloovo/web-core/models`

Shared TypeScript interfaces used across hooks and utils. Key exports:

| Interface | Used by |
|---|---|
| `IFetchOptions` | `fetchServerApi`, `useKbFetch`, `kbFetch` |
| `IUseKbFetchPayload` | `useKbFetch` local wrapper |
| `IUseKbFetchResponse<T>` | `useKbFetch` return type |
| `IUseInfiniteScrollDataPayload` | `useInfiniteScrollData` local wrapper |
| `IUseInfiniteScrollDataResponse<T>` | `useInfiniteScrollData` return type |
| `ITranslateFunction` | Permission functions, fetch adapters |

---

## Theme — `@bloovo/web-core/theme`

### `theme`
Base Mantine theme object. Merged with the tenant's branding colours in
`src/providers/settings-provider.tsx` via `mergeThemeOverrides`.

---

## What is NOT in the package (build locally)

- Module-specific components, hooks, and utils
- Permission functions and route guards
- Translation files
- Page layouts and skeletons
