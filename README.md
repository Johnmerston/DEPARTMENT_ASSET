# DEPARTMENT_ASSET — Mobile Web App

Mobile version of the **Department Resource Manager** for the **Department of Zoology (PG-SF), PSG College of Arts & Science**.

It is a static, installable web app (PWA) hosted on GitHub Pages. There is no server and no database in this repository — the app reads and writes the department's existing Google Sheet through the Google Apps Script Web App used by the desktop application.

## Setup (first launch)

1. Open the site on your phone.
2. Paste the Google Apps Script **Web App URL** (`https://script.google.com/macros/s/…/exec`).
3. Tap **Connect & Load Data**.

The URL is stored only in this device's browser storage — it is **not** part of this repository.

## What you can do

- **Dashboard** — totals for instruments, chemicals, consumables, technology and experiments; attention list (expired / expiring chemicals, low stock, calibration, maintenance, warranty); experiment readiness summary.
- **Assets** — browse Instruments, Chemicals, Consumables and Technology with search and status filters. Tap a record for full details (CAS number, formula, molecular weight, hazard class, warranty, calibration, etc.).
- **Experiments** — readiness percentage with the exact missing or insufficient resources.
- **Search** — one search across every module (names, IDs, CAS numbers, serial numbers, vendors, locations, staff…).
- **More** — procurement, maintenance/calibration records and document metadata, plus sync settings.
- **Offline** — the last pulled snapshot is cached on the device; open the app without network and refresh when back online.
- **Install** — use your browser's "Add to Home Screen" to use it like a native app.

## Editing (JM account only)

The app is read-only for everyone. To add, edit or delete records:

1. Tap **Sign in** (More → Editor access, or the account button in the header).
2. Sign in with the **JM** account.
3. Edit buttons (pencil) and a **+** button appear on each list; records can be added, edited and deleted.

Writes are sent to the Apps Script as single-record operations (`mobileSave` / `mobileDelete`) and are verified server-side — only the JM user is accepted. Edits go straight to the Google Sheet. On the desktop app, click **Pull** before **Push** so desktop pushes do not overwrite mobile edits.

## Documents

Only metadata is shown on mobile (name, category, linked asset, date). Files live on the department computer.

## Data API used (Apps Script)

| Action | Method | Purpose |
|---|---|---|
| `mobilePull` | GET | All module data + experiment requirement tables (no users) |
| `auth` | POST | Validate username/password against the `Users` sheet |
| `mobileSave` | POST | Add/edit one record (JM only) |
| `mobileDelete` | POST | Delete one record (JM only) |

The script source lives with the desktop app (`google-apps-script/Code.gs`). After pasting a new version into Apps Script, redeploy the Web App (Deploy → Manage deployments → Edit → New version).

## Local development

Any static server works, e.g.:

```powershell
npx http-server . -p 8080
```

Then open `http://localhost:8080`. The Apps Script must allow access to "Anyone" so the browser can fetch it.

## Files

```
index.html              app shell (setup, app bar, bottom nav, sheets)
css/styles.css          mobile design system
js/app.js               all views, detail sheets, forms, sync + auth logic
manifest.webmanifest    PWA manifest
sw.js                   service worker (static asset cache)
icons/                  app icons
```

When deploying UI changes, bump the `CACHE` version string in `sw.js` so installed devices pick up the new files.
