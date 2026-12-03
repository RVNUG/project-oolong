# RVNUG Event Flyer Tool

Local-only print handbill generator. **Not deployed** with the static site.

## Setup

```bash
cd flyer
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Workflow

1. Select an event from `public/data/events.json` (upcoming listed first).
2. Edit title, meeting details (takeaway, description, extras), speaker, venue, QR URL, optional sponsor.
3. Click **Export PNG (single flyer)** to download the **top handbill** as a high-res PNG, or **Print / Save PDF** for two-up Letter output.
4. Choose “Save as PDF” or a printer. Use **Letter** size with **margins: None / Minimum** (Chrome: More settings → Margins → None). Default margins leave less than 11″ printable height and the bottom handbill can spill onto a second page.
5. Each Letter page prints **two identical half-page handbills** separated by a dashed cut line (cut label is screen-only).

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Local editor + live Letter preview |
| `npm test` | Unit tests for prefill helpers |
| `npm run build` | Optional local build only (not for site deploy) |

## Notes

- QR defaults to `https://rvnug.org/event/{id}`, else the Meetup link.
- Brand mark comes from `public/images/roanoke-star-128-logo.png`.
- Spec: `docs/superpowers/specs/2026-11-21-event-flyer-tool-design.md`
