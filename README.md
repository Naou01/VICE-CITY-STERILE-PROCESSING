# VICE CITY: STERILE PROCESSING — Final Available-Source Edition

**Study Smart. Level Up. Become the Technician.**  
Created by Danica Mea Ramirez for David Santiago.  
© 2026 Danica Mea Ramirez. All Rights Reserved.

## Included in this edition

- Official supplied Vice City artwork, app icons, and installable PWA manifest.
- **256 source-based questions** combined from the two supplied Sterile Processing PDFs:
  - 208 multiple-choice
  - 27 identification
  - 21 true/false
- 20 progressive level groups across Beginner, Elementary, Intermediate, Advanced, and Expert difficulty. Questions are distributed from the available source bank; no filler questions are invented to make every level the same size.
- Study sessions: Quick Break (5), Coffee Break (10), Full Mission (20), Final Mission (100 randomized), and Full Review (all available questions).
- English, Spanish, and bilingual display modes.
- Correct-answer explanations where present in the source question data.
- XP, seven progression ranks, difficulty-based Reward Points, and progress reports.
- 100 preloaded rewards, reward redemption history, 100 preloaded penalties, penalty draw/history, and completion tracking.
- Custom rewards and penalties, plus user-managed custom motivational messages. Bundled Dani messages and her signature note remain separate from user-created messages.
- Flashcards generated from the question bank, missions, and achievements.
- Interactive Colombian buñuelo surprise: the illustrated pastry floats; tapping it separates the halves and reveals a vintage parchment letter with the reward/message or penalty. A signature note appears after a completed session.
- Local backup export and validated JSON restore.
- IndexedDB with localStorage fallback. No account, cloud database, analytics, or remote data collection is configured.
- Both original PDFs included and listed for offline caching after first successful online load.

## Question-bank limitations

The two supplied PDFs support the 256 items included in `data/questions.json`. Their available formats are multiple-choice, identification, and true/false. Other formats discussed during planning—such as matching, sequencing, enumeration, and extended case-based exercises—are **not represented as additional source questions** in this edition. They have not been fabricated or mislabeled. Some source items may have incomplete Spanish explanations or source-page references because the supplied PDFs use varying printed/PDF pagination.

## Run locally

Serve this folder over HTTP (service workers require HTTPS or localhost):

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Publish on GitHub Pages

Upload the contents of this folder to the repository's publishing branch/root and enable GitHub Pages. Open the HTTPS Pages URL once while online so the service worker can cache the app and bundled reference PDFs. Then install from the browser's install/Add to Home Screen option.

## Install

- **Android:** Open the HTTPS site in a compatible browser, choose Install app/Add to Home Screen, and launch once while online.
- **iPhone:** Open the HTTPS site in Safari → Share → Add to Home Screen → Add. Launch once while online.

Offline availability begins only after the first successful load and cache installation. A browser may need to be reopened after an update to activate the new service-worker cache.

## Personal data and backups

Study progress, XP, points, answer history, redemptions, penalties, flashcard ratings, and custom entries are stored locally in the browser on that device. GitHub Pages serves static app files; it does not receive the player's study records through this app. Anyone with physical access to an unlocked device/browser profile may be able to access its local data. Clearing browser storage, uninstalling, changing browser profiles, or losing the device may erase progress. Export backups regularly and store them somewhere safe. Restore imports player state; it does not replace the bundled question bank or default catalogs.

## Important educational note

This is a personal study aid, not an official certification examination or a substitute for current standards, manufacturer instructions for use, facility policy, or supervised competency assessment. Verify clinical procedures against authoritative current materials before applying them in practice.

## Testing status

The JavaScript syntax, JSON data files, and ZIP package structure were checked during packaging. This build has **not** been physically tested on David's specific Android/iPhone devices or across every browser. Please install and run a short test session after deployment, then export a backup before entering substantial progress.


Update note: The broken hero artwork image has been removed from the home screen. The app header and study dashboard remain. Service-worker cache version was updated to v6-no-hero.


## Android home-screen icon

This package includes standard and maskable Android launcher icons and a dedicated Apple touch icon. After publishing the updated files, remove the old home-screen shortcut/app, open the HTTPS site again in Chrome, reload it, and choose Install app/Add to Home screen. Android may keep the old icon until the previous shortcut or installation is removed. The PWA manifest requests standalone display so the installed app opens without the browser address bar.


## Repaired build notes
- The app now displays each question's recorded source PDF and the source-page note supplied in the extracted question data. Where the source data only says that printed page varies, the app states that rather than inventing a page number.
- Startup now displays a visible diagnostic if a required JSON file is missing, instead of silently leaving the status at Checking.
- The startup status reports the loaded question, reward, and penalty counts.
- The buñuelo reveal separates the pastry halves, then opens the parchment and scrolls it into view.
- Upload the contents of this folder together at the GitHub Pages publishing root.


## GitHub Pages deployment (flat-root layout)
Upload every file in this folder directly to the repository root. The app loads `questions.json`, `catalogs.json`, and `messages.json` beside `index.html`; it also supports a `data/` folder as a fallback. Keep the PDF reference files in the repository root if you want them available as source material. The service worker caches available files individually so one optional missing PDF or icon cannot prevent the app from starting. After committing, open the published site once online and refresh; remove the old installed shortcut and reinstall if the app icon or cached shell remains stale.
