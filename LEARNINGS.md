# ShieldKit Frontend — Learnings

## Phase 1: Foundation
- Directory name with spaces causes issues with `create-next-app` (npm naming restrictions). Created in /tmp and copied over.
- Next.js 14 scaffold uses local Geist fonts by default — replaced with Google Fonts (Inter, JetBrains Mono, Instrument Serif) per design system.
- Using `@types/d3` for TypeScript support since D3 v7 doesn't include types by default.
- Zod v4 is latest (v4.3.6) — API may differ from v3 docs.
- Framer Motion v12 — `motion.button` works but has type conflicts with native HTML button props (specifically `onDrag`). Solved by extending `ComponentPropsWithoutRef<typeof motion.button>` instead of `ButtonHTMLAttributes<HTMLButtonElement>`.
- SWR v2 — key can be array for cache uniqueness, `refreshInterval` can be a function for conditional polling (used in useScan for running scans).

## Phase 2: Landing Page
- Instrument Serif only has weight 400 — use italic for variation if needed.
- Framer Motion `useInView` with `{ once: true }` is better for scroll animations than intersection observer directly.
- Recharts v3 Tooltip `labelFormatter` expects `(label: ReactNode)` not `(label: string)` — use `String(v)` cast.

## Phase 3: Auth + Dashboard Shell
- `useSearchParams()` in Next.js 14 App Router requires Suspense boundary at the page level. Without it, build fails with prerender error.
- Next.js Image component requires `remotePatterns` in next.config for external URLs (GitHub avatars).
- Auth guard via `useEffect` + `router.replace` is simplest approach for client-side auth with JWT stored in localStorage.

## Phase 4-6: Dashboard + Scans
- Recharts v3 has some breaking type changes from v2. PieChart/LineChart/BarChart work the same but Tooltip types are stricter.
- `cn()` utility (filter + join) is simpler than clsx for this project — no need for extra dependency.
- Build output: Landing page 136kB, Dashboard 264kB first load. Dashboard is heavy due to Recharts. Consider lazy-loading charts in Phase 10.

## Deployment
- Will deploy via Git push to Vercel (auto-detect Next.js). Need to set env vars: NEXT_PUBLIC_API_URL, NEXT_PUBLIC_GITHUB_CLIENT_ID, NEXT_PUBLIC_APP_URL.
