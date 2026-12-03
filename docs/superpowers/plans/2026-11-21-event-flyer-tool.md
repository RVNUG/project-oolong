# Event Flyer Local Tool Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a local-only Vite + React flyer tool under `flyer/` that prefills from `events.json`, edits live, and prints a US Letter stacked handbill.

**Architecture:** Nested micro-app with its own package.json. Dev server aliases site `public/data` and brand images. Screen = editor + Letter preview; `@media print` hides chrome and prints one page.

**Tech Stack:** Vite 6+, React 19, TypeScript, `qrcode` (SVG), CSS print stylesheet.

## Global Constraints

- Must not be part of the static site deploy / main Vite build
- US Letter 8.5×11"; ~0.5" L/R margins; stacked classic layout
- Paper `#faf9f6`, accent `#5c2d91`
- QR: `https://rvnug.org/event/{id}` preferred, else Meetup `link`, overridable
- Takeaway starts empty; description = first 2–3 sentences; extras empty
- Sponsor strip manual only
- Spec: `docs/superpowers/specs/2026-11-21-event-flyer-tool-design.md`

## File map

| Path | Responsibility |
|---|---|
| `flyer/package.json` | Deps + scripts |
| `flyer/vite.config.ts` | Aliases `@site-data`, `@site-images`; fs.allow parent |
| `flyer/tsconfig.json` | TS config |
| `flyer/index.html` | Entry HTML |
| `flyer/src/main.tsx` | React mount |
| `flyer/src/App.tsx` | Load events, draft state, layout |
| `flyer/src/types.ts` | MeetupEvent + FlyerDraft types |
| `flyer/src/utils/mapEventToDraft.ts` | Prefill mapping |
| `flyer/src/utils/formatFlyerDateTime.ts` | Date/time display |
| `flyer/src/utils/stripMarkdownLight.ts` | Description cleanup |
| `flyer/src/utils/defaultQrUrl.ts` | QR URL preference |
| `flyer/src/utils/__tests__/*.test.ts` | Unit tests for utils |
| `flyer/src/components/EventPicker.tsx` | Select event |
| `flyer/src/components/FlyerEditor.tsx` | Form fields |
| `flyer/src/components/FlyerPage.tsx` | Print surface markup |
| `flyer/src/components/QrCode.tsx` | QR SVG |
| `flyer/src/styles/app.css` | Tool chrome |
| `flyer/src/styles/flyer.css` | Flyer + print CSS |
| `flyer/README.md` | How to run / print |
| `flyer/vitest.config.ts` | Test runner for flyer utils |

---

### Task 1: Scaffold `flyer/` + util tests (TDD)

**Files:**
- Create: all `flyer/` scaffold + util modules + tests listed above (utils first)

**Interfaces:**
- Produces:
  - `formatFlyerDateTime(localDate: string, localTime: string): string`
  - `stripMarkdownLight(md: string): string`
  - `extractSentences(text: string, max: number): string`
  - `defaultQrUrl(eventId: string, meetupLink: string): string`
  - `cleanEventTitle(name: string): string`
  - `mapEventToDraft(event: MeetupEvent): FlyerDraft`
  - `FlyerDraft` type with fields: title, takeaway, description, extras, speakerName, speakerRole, dateTimeLine, venueName, venueAddress, welcomeLine, qrUrl, showSponsor, sponsorName, sponsorLogoUrl

- [x] **Step 1:** Scaffold package (package.json, vite, tsconfig, index.html, vitest) with react, react-dom, qrcode, vitest
- [x] **Step 2:** Write failing tests for `defaultQrUrl`, `formatFlyerDateTime`, `cleanEventTitle`, `mapEventToDraft`
- [x] **Step 3:** Implement utils until tests pass
- [x] **Step 4:** Run `cd flyer && npm test`

### Task 2: FlyerPage + print CSS

**Files:**
- Create: `FlyerPage.tsx`, `flyer.css`, `QrCode.tsx`

**Interfaces:**
- Consumes: `FlyerDraft`
- Produces: `<FlyerPage draft={FlyerDraft} />` printable root with class `flyer-page`

- [x] **Step 1:** Implement QrCode from URL via `qrcode` toSVG
- [x] **Step 2:** Implement FlyerPage stacked layout per spec
- [x] **Step 3:** Print CSS: `@page { size: letter; margin: 0 }`, hide `.no-print`, flyer 8.5in×11in

### Task 3: Editor + App shell

**Files:**
- Create: `EventPicker.tsx`, `FlyerEditor.tsx`, `App.tsx`, `main.tsx`, `app.css`, `README.md`

**Interfaces:**
- Consumes: events list, `mapEventToDraft`, `FlyerPage`
- Produces: working `npm run dev` tool

- [x] **Step 1:** Load events via `@site-data/events.json`
- [x] **Step 2:** Wire picker → draft → editor → live preview
- [x] **Step 3:** Print button → `window.print()`
- [x] **Step 4:** README with run/print instructions
- [x] **Step 5:** Verify manually against a past event

## Spec coverage checklist

- Local-only nested app ✓ Task 1–3
- Prefill + edit ✓ Task 1, 3
- Letter print ✓ Task 2
- Stacked visual + meeting details ✓ Task 2
- QR preference ✓ Task 1
- Manual sponsor ✓ Task 2–3
- Error empty events / bad QR ✓ Task 2–3
