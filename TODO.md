# ShieldKit Frontend — TODO

## Phase 1: Foundation ✅
- [x] Create Next.js 14 app with TypeScript + Tailwind
- [x] Configure tailwind.config.ts with full design system colors
- [x] Install all dependencies (framer-motion, lucide, swr, d3, recharts, rhf, zod)
- [x] Add Google Fonts (Inter, JetBrains Mono, Instrument Serif)
- [x] Create shared components (Button, Badge, Card, Input, Modal, Skeleton, Toast, CopyButton, Tooltip, GradientText)
- [x] Create lib/api.ts, lib/auth.ts, lib/utils.ts, lib/constants.ts, lib/types.ts
- [x] Create SWR hooks (useUser, useRepos, useScans, useScan, useFindings, useDependencies)
- [x] Create TODO.md, LEARNINGS.md

## Phase 2: Landing Page ✅
- [x] Hero section with Instrument Serif headline + animated score gauge
- [x] How It Works section (3 steps)
- [x] Features grid (6 features)
- [x] Social proof section (stats + quote)
- [x] Pricing section with annual toggle
- [x] CTA section
- [x] Footer with nav links + social icons
- [x] Framer Motion scroll animations (useInView + stagger)
- [x] Open Graph meta tags

## Phase 3: Auth + Dashboard Shell ✅
- [x] /auth/login page (GitHub OAuth button)
- [x] /auth/callback page (Suspense-wrapped, code exchange)
- [x] Dashboard layout (collapsible sidebar + topbar)
- [x] Auth guard (redirect if no token)

## Phase 4: Dashboard Home ✅
- [x] Metric cards row (repos, avg score, findings, scans)
- [x] Recent scans table (sortable, with severity icons)
- [x] Score trend chart (Recharts LineChart)
- [x] Severity donut chart (Recharts PieChart)
- [x] Category breakdown bar chart
- [x] Quick actions card
- [x] Empty states

## Phase 5: Repos + Scan Trigger ✅
- [x] /dashboard/repos page
- [x] RepoCard component (name, score, scan button)
- [x] Scan trigger flow (button → API → redirect to scan detail)
- [x] ScanProgress component (step dots with animation)
- [ ] Repo picker modal (GitHub repo search + connect) — deferred

## Phase 6: Scan Detail + Findings ✅
- [x] /dashboard/scans/[id] page with tabs (findings, deps, heatmap)
- [x] ScoreCard with animated SVG gauge
- [x] Severity summary pills
- [x] FindingsTable with severity + category filters
- [x] FindingCard (expandable: code snippet + description)
- [x] FixPromptModal with copy buttons (Cursor, Claude Code, raw)
- [x] /dashboard/scans list page with pagination

## Phase 7: Visualizations
- [ ] DependencyTree (D3 force graph)
- [ ] SecurityHeatmap (D3 treemap)
- [ ] ProjectAnatomy (SVG diagram)
- [x] SeverityDonut (Recharts)
- [x] TrendLine (Recharts)
- [x] CategoryBreakdown (Recharts)

## Phase 8: Settings + Billing ✅
- [x] Settings page (account, usage bars, billing, danger zone)
- [x] Upgrade page (reuses Pricing component)
- [x] TierBadge component
- [x] UsageBar component
- [ ] DodoPayments checkout redirect — needs API integration

## Phase 9: Public Pages + SEO
- [ ] /pricing standalone page
- [ ] /scan public page
- [ ] /platforms/[slug] pages
- [ ] /blog with MDX
- [ ] Sitemap, robots.txt, JSON-LD

## Phase 10: Polish
- [ ] Page transitions
- [ ] Loading skeletons everywhere
- [ ] Error boundaries
- [ ] 404 page
- [ ] PostHog analytics
- [ ] Lighthouse audit
- [ ] Mobile testing
- [ ] PWA manifest
