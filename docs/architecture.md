# Architecture

> Sources: `AGENTS.md`, `src/proxy.ts`, `src/providers/current-user-provider.tsx`,
> `src/providers/settings-provider.tsx`, `src/app/[locale]/layout.tsx`,
> `src/app/[locale]/(core-adapter)/_lib/utils/fetch.ts`,
> `src/app/[locale]/(core-adapter)/_lib/utils/interceptor.ts`,
> `src/app/[locale]/auth/_lib/hooks/use-layout-guard.ts`

---

## Rendering Model

Every component is a **Server Component by default**. Add `'use client'` only when
the file uses hooks, browser events, or browser APIs.

```mermaid
graph TD
    SC[Server Component<br/>no directive] -->|"data via fetchServerApi"| BE[(Backend API)]
    SC -->|renders| CC["Client Component<br/>'use client'"]
    CC -->|"data via useKbFetch / SWR"| PROXY["/be-api/* rewrite"]
    PROXY --> BE
```

**Rules derived from this model:**
- `fetchServerApi` is for Server Components only — it hits the internal API server directly.
- `useKbFetch` (SWR wrapper) is for Client Components — it routes through `/be-api/*`.
- Never call `fetchServerApi` inside a `'use client'` file.

---

## Request and Data Flow

```mermaid
sequenceDiagram
    participant Browser
    participant Proxy as src/proxy.ts (middleware)
    participant NextJS as Next.js App Router
    participant API as Backend (NEXT_PUBLIC_INTERNAL_API_SERVER)

    Browser->>Proxy: GET /en/jobs/list
    Proxy->>Proxy: check CURRENT_USER cookie
    Proxy->>Proxy: resolve locale (lang param → cookie → default)
    alt unauthenticated + protected route
        Proxy-->>Browser: redirect → /auth
    else authenticated
        Proxy->>NextJS: handleI18nRouting(request)
    end

    NextJS->>NextJS: render Server Component
    NextJS->>API: fetchServerApi({ url })
    API-->>NextJS: JSON response
    NextJS-->>Browser: HTML (streamed)

    Browser->>Proxy: GET /be-api/jobs
    Proxy->>Proxy: apiInterceptor — inject Authorization header + lang param
    Proxy->>API: rewrite → INTERNAL_API_SERVER/jobs
    API-->>Browser: JSON (via SWR / useKbFetch)
```

**API interceptor** (`src/app/[locale]/(core-adapter)/_lib/utils/interceptor.ts`):
Appends `Authorization: Bearer <accessToken>` from the `CURRENT_USER` cookie and
sets `lang` query param on every `/be-api/*` request that passes through proxy.

---

## Auth Flow

```mermaid
flowchart TD
    REQ[Incoming request] --> PROXY[proxy.ts]
    PROXY -->|static / _next / /api/*| PASS[NextResponse.next]
    PROXY -->|/next-api/*| PASS
    PROXY -->|/be-api/* prefix| INTERCEPT[apiInterceptor<br/>inject auth header + lang]
    PROXY --> COOKIE{CURRENT_USER<br/>cookie present?}
    COOKIE -->|No + protected route| REDIRECT_AUTH[redirect → /auth]
    COOKIE -->|Yes + auth page| CONTINUE[allow — guarded by useLayoutGuard]
    COOKIE -->|Yes + protected route| I18N[handleI18nRouting]

    I18N --> LAYOUT[layout.tsx → SettingsProvider]
    LAYOUT --> SETTINGS[useWebsiteSettings<br/>fetch website config]
    SETTINGS --> USER[UserProvider → useCurrentUser<br/>fetch full user data]
    USER --> GUARD[useLayoutGuard<br/>check route permissions]
    GUARD -->|allowed| CHILDREN[render page children]
    GUARD -->|denied| NOT_FOUND[redirect → /404]
```

**Key actors:**
| Actor | File | Responsibility |
|---|---|---|
| `proxy.ts` | `src/proxy.ts` | Edge-level auth check via cookie; blocks unauthenticated access before SSR |
| `SettingsProvider` | `src/providers/settings-provider.tsx` | Fetches website settings; wraps `UserProvider`; applies Mantine theme |
| `UserProvider` | `src/providers/current-user-provider.tsx` | Fetches full user data and permissions; owns `UserContext` |
| `useLayoutGuard` | `src/app/[locale]/auth/_lib/hooks/use-layout-guard.ts` | Client-side per-route permission check; prevents content flash |
| `_guards/guard.ts` | Per page | Per-page boolean access check registered in `route-guards.ts` |

---

## State Management Split

The codebase separates state into three explicit layers. Do not mix them.

```mermaid
graph LR
    subgraph Server State
        SWR["SWR / useKbFetch<br/>remote data cache"]
        SSR["fetchServerApi<br/>SSR data"]
    end
    subgraph UI State
        CTX["React Context<br/>UserContext, SettingsContext"]
        LOCAL["useState<br/>modal open, active tab"]
    end
    subgraph URL State
        QS["useSearchParams<br/>filters, pagination, search"]
    end
```

| Layer | Mechanism | Owned by |
|---|---|---|
| **Server state** — remote data | `useKbFetch` (SWR) / `fetchServerApi` | `_lib/hooks/` |
| **Global UI state** — user, settings | React Context (`UserContext`, website settings) | `src/providers/` |
| **Local UI state** — ephemeral | `useState` in a component or hook | Component or `_lib/hooks/` |
| **URL state** — filters, pagination | `useSearchParams` / `useRouter` | `_lib/hooks/` |

**Rules:**
- Server state never goes into `useState` — use SWR mutation and revalidation.
- Global state never goes into URL params — that is settings/user context territory.
- Filter and pagination state belongs in the URL, not in `useState`.

---

## Provider Hierarchy

Defined in `src/app/[locale]/layout.tsx`:

```
NextIntlClientProvider          ← i18n messages
  └── FetchAdapters             ← registers global SWR error handler
        └── SettingsProvider    ← website settings + Mantine theme + UserProvider
              ├── KbAppBroadcastListener   ← BroadcastChannel listener (standalone)
              └── DirectionProvider        ← RTL/LTR from locale
                    └── SocketProvider     ← Socket.IO connection
                          └── {children}
                          └── <Notifications />
```
