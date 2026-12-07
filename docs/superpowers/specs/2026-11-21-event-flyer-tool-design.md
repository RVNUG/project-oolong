# Event flyer local tool (print handbill)

**Date:** 2026-11-21  
**Status:** Approved

## Problem

RVNUG needs a printable US Letter flyer for meetup talks. The content shape is known (brand, title, meeting details, speaker, when/where, QR, optional sponsor), but there is no local tool to prefill from existing event data and produce a clean, ink-efficient printout. This must not ship as part of the static site.

## Goals

1. Provide a **local-only Vite micro-app** under `flyer/` that organizers can run to generate event flyers.
2. **Prefill from** `public/data/events.json`, then allow full field edits before print.
3. Output a **US Letter (8.5×11")** single-page flyer via browser Print → PDF/paper.
4. Match the approved visual: **stacked classic** layout, warm off-white paper, purple accents, Roanoke star mark, hairline rules — ink-efficient.
5. QR defaults to `https://rvnug.org/event/{id}` when usable, else the Meetup `link`, and remains overridable.
6. Optional **manual** sponsor strip (name + logo) when needed.

## Non-goals

- Deploying the flyer tool with the static site / GitHub Pages / PWA
- Auto-downloading PDF without the print dialog
- Persisting drafts (localStorage) in v1
- Auto-syncing sponsor logos from `sponsors.json` (manual only)
- Editing or mutating `events.json` from the tool

## Approach

Nested Vite + React + TypeScript app at repo root: `flyer/`. Own `package.json` and Vite config. Not imported by the main site build.

**Recommended runtime:** `cd flyer && npm install && npm run dev` → pick event → tweak → Print.

### Architecture

| Piece | Responsibility |
|---|---|
| Event picker | Load `events.json` (upcoming first); select → map into flyer draft |
| Editor panel | Controlled inputs for every flyer field; Print button |
| Flyer preview | Letter-proportion component; live updates from draft state |
| Print CSS | Hide chrome; one Letter page; ~0.5" L/R, ~0.65–0.75" T/B |
| QR generator | Client-side QR from current URL field |
| Brand assets | Alias/copy Roanoke star / RVNUG logo from main repo images |

### Data flow

1. Flyer Vite config aliases `@site-data` → `../public/data` and allows reading the parent `public/` tree in dev.
2. App fetches `@site-data/events.json` (or equivalent static import path) on load.
3. On select, build a `FlyerDraft` from the Meetup event.
4. User edits draft in the panel; preview re-renders.
5. Print uses the same preview DOM; `@media print` isolates the page.

### Prefill mapping

| Flyer field | Source / default |
|---|---|
| Title | `name`, with light cleanup of “In Person:” / similar prefixes; editable |
| Takeaway | Starts **empty**; editor placeholder guides “A practical evening exploring …”; fully editable |
| Description | First ~2–3 sentences of `description` after light markdown strip; editable |
| Extras | Empty list; user adds bullets (pizza, parking, bring laptop) via multiline text (one bullet per line) |
| Speaker name / role | Empty (Meetup payload rarely structured); editable |
| Date / time display | From `local_date` / `local_time` → e.g. `THU JUN 4  /  6:00 PM`; editable |
| Venue / address | `venue.name`, `address_1`, city, state; editable |
| Welcome line | `All experience levels welcome.` |
| QR URL | `https://rvnug.org/event/{id}` preferred, else `link` |
| Sponsor | Off; optional name + logo **URL** (optional file input → object URL is fine for local print) |

### Visual layout (approved)

**Stacked classic**, top → bottom:

1. Star mark + **RVNUG PRESENTS** (+ optional group subtitle)
2. Hairline rule
3. Talk title (serif)
4. **Meeting details** block (purple left rule): takeaway → 2–3 sentence description → optional extras bullets
5. Speaker name + role
6. Flexible spacer
7. Date/time (purple), venue, address
8. Welcome line (italic)
9. QR + “See details & RSVP” / `rvnug.org`
10. Optional dashed sponsor strip

**Visual system**

- Paper: `#faf9f6`
- Accent: `#5c2d91`
- Title: Georgia (or similar expressive serif); UI/meta: Segoe UI / system sans
- Graphics: star mark + rules only; no heavy fills
- Side margins ~0.5"; avoid narrow centered column

### Tool UI

- Desktop: controls left, live Letter preview right (scaled to viewport)
- Narrow: controls above preview
- Print hides controls; flyer fills one Letter page

### Components (suggested)

- `App` — shell, load events, draft state
- `EventPicker`
- `FlyerEditor` — form fields
- `FlyerPreview` / `FlyerPage` — print surface
- `QrCode` — URL → SVG/canvas
- Utils: `mapEventToDraft`, `formatFlyerDateTime`, `stripMarkdownLight`, `defaultQrUrl`

### Dependencies

- React + Vite + TypeScript (local to `flyer/`)
- Small QR library (e.g. `qrcode`)
- No requirement to share the main site’s node_modules

## Error handling

- Missing/unreadable `events.json` → clear error in the panel; empty picker
- Event without venue → leave venue/address blank for manual fill
- Invalid/empty QR URL → show placeholder box; do not crash print
- Missing logo asset → text-only brand eyebrow still works
- Very long title/description → preview wraps; print stays one page via conservative type scale (user shortens copy if overflow)

## Testing / verification

- Manual: select a known event (e.g. past David Bates talk) → fields prefill → Print preview shows one Letter page
- Manual: override QR URL and confirm QR regenerates
- Manual: enable sponsor strip with a logo URL; disable and confirm strip hidden
- Optional light unit tests for `mapEventToDraft` / date formatting / QR URL preference (not blocking v1)

## Out of scope follow-ups

- localStorage drafts
- Two-up half-letter
- Pulling sponsors from `sponsors.json`
- CI build of `flyer/` (keep local-only unless later desired)
