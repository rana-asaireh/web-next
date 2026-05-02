# Angular → React Migration Notes

> Sources read to produce this document:
> `src/app/[locale]/(core-adapter)/_lib/constant/angular-routes.ts`,
> `src/app/[locale]/auth/_lib/hooks/use-layout-guard.ts`,
> `src/providers/current-user-provider.tsx`,
> `src/app/[locale]/(core-adapter)/_lib/hooks/use-zod-form.ts`,
> `src/app/[locale]/(core-adapter)/_lib/utils/fetch-adapters.ts`,
> `src/app/[locale]/(protected)/jobs/_lib/route-guards.ts`,
> `src/app/[locale]/(protected)/jobs/_lib/permissions/jobs.permissions.ts`,
> `src/app/[locale]/(core-adapter)/_lib/constant/angular-routes.ts`

The app was migrated from Angular. Some Angular patterns still exist as
legacy references (e.g., `ANGULAR_ROUTES`). This document records how each
Angular pattern maps to its React equivalent so that remaining legacy code
can be replaced consistently.

---

## State Management

| Angular | React equivalent |
|---|---|
| `BehaviorSubject` / RxJS state | SWR (`useKbFetch`) for server state; React Context for global UI state |
| `Injectable` service with shared state | `src/providers/` context providers (`UserProvider`, `SettingsProvider`) |
| Component-local state (`this.x`) | `useState` in a component or in a `_lib/hooks/` hook |
| RxJS `Observable` subscriptions | SWR revalidation + `mutate` |

**Pattern in use:**
- Remote/server state → `useKbFetch` (SWR cache, revalidation via `revalidateByBaseApiKeys`)
- Global app state → `UserContext` (user + permissions), website settings context
- Local UI state → `useState` scoped to the component or a dedicated hook
- Filter/pagination state → URL via `useSearchParams` and `useRouter`

---

## Forms

| Angular | React equivalent |
|---|---|
| `ReactiveFormsModule` + `FormGroup` | `react-hook-form` + `zod` v4 |
| `FormBuilder.group({ field: [value, validators] })` | Zod schema in `_lib/utils/[name].schema.ts` |
| `Validators.required`, `Validators.minLength` | Zod v4 schema rules |
| Template-driven two-way binding (`[(ngModel)]`) | Controlled via `register()` from `react-hook-form` |
| Custom async validators | Zod `.refine()` or `.superRefine()` |

**Pattern in use:**
```ts
// Schema lives in _lib/utils/
const schema = z.object({ name: z.string().min(1) });

// Form is wired with useZodForm (from @core-adapter)
const form = useZodForm({ inputSchema, ...rhfOptions });
```
`useZodForm` at `@core-adapter/_lib/hooks/use-zod-form.ts` wraps `useForm` from
react-hook-form and builds a Zod resolver from a structured `inputSchema` array.

---

## Route Guards

| Angular | React equivalent |
|---|---|
| `CanActivate` guard | `_guards/guard.ts` per page (returns `boolean`) |
| `RouterModule` route config | `route-guards.ts` per module (aggregates guards into `IGuards`) |
| Guard injected via DI | Guard function called inside `useLayoutGuard` hook |
| Global guard check | `useLayoutGuard` in `UserProvider` evaluates `isAllowedToAccessProtectedRoute` |

**Pattern in use:**

```
proxy.ts              → edge-level check (unauthenticated → redirect to /auth)
useLayoutGuard        → client-level check (permissions + route rules)
_guards/guard.ts      → per-page boolean (registered in route-guards.ts)
route-guards.ts       → module IGuards map used by useLayoutGuard
```

`ANGULAR_ROUTES` (`(core-adapter)/_lib/constant/angular-routes.ts`) still
exists as a temporary redirect target for routes not yet migrated.
It is marked `TODO: to be removed after refactor done`.

---

## Services

| Angular | React equivalent |
|---|---|
| `@Injectable` service with HTTP calls | Hook in `_lib/hooks/` wrapping `useKbFetch` |
| `HttpClient.get<T>(url)` | `useKbFetch<T>({ url })` — client side |
| `HttpClient` in a server context | `fetchServerApi<T>({ url })` — server only |
| Error interceptor (`HttpInterceptor`) | `fetch-adapters.ts` global error handler + `apiInterceptor` in `proxy.ts` |
| Token refresh | `refreshTokenSendFetchRequest` in `@auth/_lib/utils/token-management.ts` |
| Auth header injection | `apiInterceptor` in `proxy.ts` injects `Authorization: Bearer <token>` |

---

## Routing

| Angular | React equivalent |
|---|---|
| `RouterModule.forRoot(routes)` | Next.js App Router file-system routing under `src/app/[locale]/` |
| Route path string in `routes` array | File path under `(protected)/[module]/` |
| `router.navigate(['/path'])` | `useRouter().push(getRouteWithLocale({ route }))` |
| Lazy-loaded modules | Next.js automatic code splitting per page |
| Route params (`ActivatedRoute`) | `await props.params` in page/layout (async in Next.js 16) |
| Query params | `useSearchParams()` |
| Locale / i18n routes | `next-intl` with `localePrefix: always` — every URL is `/en/...` or `/ar/...` |

---

## Templates

| Angular | React equivalent |
|---|---|
| `.html` template file | JSX inside `[name].tsx` component file |
| `*ngIf="condition"` | `{condition && <Component />}` or ternary |
| `*ngFor="let x of list"` | `{list.map(x => <Component key={x.id} />)}` |
| `[class.active]="bool"` | Mantine style props or `className` |
| `(click)="handler()"` | `onClick={handler}` — handler defined in `_lib/hooks/` |
| Pipes (`date \| dateFormat`) | Util functions in `_lib/utils/` (e.g., `dayjs` for date formatting) |
| `async` pipe | Not needed — SWR handles async state; components render from hook return values |

---

## Still Pending Migration

- `ANGULAR_ROUTES` in `(core-adapter)/_lib/constant/angular-routes.ts` — used as
  fallback redirect targets. Remove once all destination pages exist in React.
- Landing page redirect (`router.replace('/')` in `useLayoutGuard`) is marked TODO
  pending a React landing page implementation.
