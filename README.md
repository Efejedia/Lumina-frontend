# Lumina frontend

Next.js 15 (App Router) · TypeScript · Tailwind CSS 3 · Framer Motion · React Query + Zustand · shadcn-style UI · Lucide (used sparingly).

## Run it

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

It runs fully **without a backend**: `NEXT_PUBLIC_USE_MOCK=true` (default) serves illustrative data from `src/lib/api/mock-db.ts`, simulates live conversation events, and gives the widget a small rule-based agent.
Set `NEXT_PUBLIC_USE_MOCK=false` to call the FastAPI backend.

## Routes

| Route | What |
|---|---|
| `/` | Landing page (hero, product, how it works, pricing, CTA) with the live widget |
| `/login`, `/signup` | Auth (mock accepts any valid email + 8-char password) |
| `/dashboard` | Overview: stats, volume chart, "needs a human", recent AI actions |
| `/dashboard/conversations[/id]` | Inbox + thread, action cards, take over / reply / resolve |
| `/dashboard/performance` | AI quality metrics |
| `/dashboard/settings` | Autonomy and guardrails, integrations, widget install snippet |
| `/embed` | The widget alone, meant to be loaded in an iframe |

## Structure

```
src/
  app/                    routes only (thin)
  components/
    ui/                   button, card, badge, input (shadcn-style, cva)
    marketing/            navbar, hero, sections, SVG illustrations
    dashboard/            shell, stat cards, chart, inbox, thread
  features/widget/        self-contained widget (public API: index.ts)
  lib/api/                service layer: http client + one module per resource
  lib/realtime/           WebSocket client (reconnect + backoff) + mock feed
  hooks/                  React Query hooks, realtime wiring
  stores/                 Zustand: auth, widget, realtime
  types/                  shared domain types (mirror your Pydantic schemas)
public/embed.js           loader script customers paste on their site
```

`features/widget` imports only from `lib`, `stores` and `types`, so it can be moved into `packages/widget` of a monorepo without untangling.

## Embedding the widget

```html
<script src="https://YOUR-HOST/embed.js" data-key="pk_live_xxx" defer></script>
```

`embed.js` adds a transparent fixed iframe pointing at `/embed`. The widget `postMessage`s `open` / `close` so the iframe grows and shrinks. `/embed` sends `frame-ancestors *` (see `next.config.mjs`); restrict that to each customer's allowed domains once the backend knows them.
Voice: `WidgetMode = 'text' | 'voice'` exists in the store and the composer has a disabled mic button as the slot for it.

## Backend contract (what the services call)

Base `NEXT_PUBLIC_API_URL`, bearer token from login.

| Call | Used by |
|---|---|
| `POST /auth/login`, `/auth/signup` → `{token, user}` | auth form |
| `GET /conversations?status=ai\|human\|resolved&q=` | inbox |
| `GET /conversations/{id}` | thread |
| `POST /conversations/{id}/takeover`, `/resolve` | thread actions |
| `POST /conversations/{id}/messages` `{content}` | agent reply |
| `GET /analytics/overview`, `/analytics/performance` | dashboard |
| `GET/PUT /settings` | settings |
| `POST /widget/sessions/{id}/messages` `{content}` → `{steps:[{delayMs,message}], escalated}` | widget |
| `WS NEXT_PUBLIC_WS_URL?token=` emits `message.created`, `conversation.updated`, `typing` | live updates |

Exact shapes are in `src/types/index.ts`. If the backend streams widget replies over the socket instead of returning `steps`, change only `lib/api/widget.ts` and `features/widget/use-widget-chat.ts`.

## Review pass: what changed

**Fixes**
- Page transitions moved from a root `template.tsx` to `dashboard/template.tsx`, so the sidebar and realtime socket no longer remount on navigation.
- Settings no longer wipes unsaved edits when an integration is toggled.
- Inbox search is debounced (one request per pause, not per keystroke); realtime events no longer refetch analytics, and list refetches are coalesced.
- Sidebar user name is read after mount, which removes a hydration mismatch from the persisted auth store.
- Added `not-found`, `error` boundaries, a skip link, `main` landmarks, and reduced-motion support.

**Performance**
- Hero is server-rendered with CSS animation, so the headline paints without waiting for JS.
- framer-motion is loaded through `LazyMotion` (async) with `m` components instead of the full bundle.
- Memoised message rows, inbox rows and chart paths. Overview polls every 30s instead of reacting to every event.
- No new dependencies were added.

**Product and UI**
- Landing: new hero, benefits strip, interactive demo (track order, change payment, cancel and refund, escalate), 8-item capability grid, trust and control section, monthly/yearly pricing, FAQ, mobile nav and a real footer.
- Dashboard: customer context panel (orders, history, plan), human approval card for over-limit actions, "Approval needed" badge in the inbox, "Demo data" badge in mock mode.
- Widget: payment-update, cancel-order and refund flows with confirm/decline.
- Added endpoint for the backend: `POST /conversations/{id}/approval {decision: "approve"|"decline"}`. Conversations may now include `context` and `pendingApproval` (see `types/index.ts`).

## Notes

- Pricing, FAQ answers and trust claims are placeholder copy: confirm them against what the real product does before launch.
- Dashboard routes are not auth-guarded yet; add a `middleware.ts` (cookie) or a client guard once the real auth exists.
- Verification done here: all 65 source files parse; a type-check against stubbed third-party modules found no errors in the project's own code; every internal link and anchor resolves. Not done: `npm install`, `next build`, or opening it in a browser (no network in the sandbox). Run `npm run typecheck && npm run build` first.
