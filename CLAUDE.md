# Weather

Static single-page weather app on GitHub Pages (`weather.ivanovp.site`, see `CNAME`).
Vanilla JS + hand-written CSS, no build, no backend, no API keys. Data from
Open-Meteo (forecast, air quality, ensemble, geocoding) + BigDataCloud
(reverse geocode). README.md is the user-facing spec — read it before features.

Planning documents are kept outside this repo. If they are available in the session, follow them; never copy personal data here.

## Priority #1: the live app works and people use it daily

`weather.ivanovp.site` is in real daily use (installed as a PWA on phones). Keeping it
working beats any new feature, refactor or cleanup.

- Every change must leave existing behaviour intact unless the user explicitly
  asked to change it. When in doubt, don't ship it — ask.
- Prefer small, reversible changes. No big-bang rewrites; refactors go in steps,
  each verified on its own.
- Nothing reaches `main` unverified: `/smoke-test` (phones + desktop) before
  proposing a pull request, `/release` before a release.
- If something could break for existing users (saved location, installed PWA,
  stale cached JS/CSS), call it out first — see "Ask first" #3.
- A regression on the live site is the top priority: fix or revert first,
  everything else waits.

## Hard rules (do not break without asking)

- **No build step, no framework, no npm deps, no bundler.** Plain `<script>`.
  New third-party script/CDN or new API host → ask first.
- **No API that needs a key.** Anything keyed would force a backend; out of scope.
- **Three source files.** `index.html` (markup + meta), `app.js` (all logic),
  `styles.css` (all styling). Don't split into modules/new files unless agreed.
- **Scope discipline.** Change only what the task needs. No drive-by refactors,
  renames, reformatting, or "while I'm here" fixes — list them as suggestions instead.
- **`?v=dev` in `index.html` stays as it is.** The release (`.github/workflows/pages.yml`) replaces it with the number of
  the version, so that new HTML never pairs with old JS/CSS from the CDN's cache.
- The number of a version (`2026.12.1`) is given by `.github/version.mjs` after a merge into `main`, with a tag and a release.
  Nobody types it, and that file is a copy, the same in all the apps: it is not changed here.
- **README stays in sync.** Feature, data source, threshold or limitation
  changes → update the matching README section in the same change.

## app.js map

One `DOMContentLoaded` closure, sections marked by `/* ===== Title ===== */`
banners (find by title, line numbers drift). In order:

| Section | What lives there |
|---|---|
| UI strings | `TXT` — every user-visible string; `CONDITIONS` (WMO code → name) |
| WMO code groups | `RAIN_/SNOW_/THUNDER_/FOG_CODES` |
| Weather icon set | `ICONS` inline SVG factories, `getIcon(code, isDay, size)` |
| Background selection | `SKIES` (colours per photo), `BG_FILES`, `GRAD`, `bgCategory`, `timeBucket`, `pickBackground`, `applyBackground` |
| Moving sky | `SKY_FX` (what moves on each photo), one canvas `.sky-fx`, `startSky`/`stopSky`/`wakeSky` |
| Formatting helpers | UV/compass/time/day-name formatters (24h, API times already local) |
| DOM references / state | `lastRender {data, meta, airQuality, ensemble}`, `lastCoords`, abort controllers |
| Selector | `slideTo()`: the marker that slides to the picked hour, day or tab; wheel→horizontal on the hours |
| State screens | `showState('loading'|'error'|'empty'|'none')` |
| Rendering | `renderHourly`, `renderPickedHour`, `renderDaily`, `renderPastDays`, `nowSummary` (the sentence), `renderWeather`; state `pickedHour`, `pickedDate`, `forecastMode` |
| Last-location persistence | `localStorage['weatherLastLocation']` (schema `v: 1`); `takeMovedLocation`: the place that the old address `ivanovp.site` (until January 2027, now the portfolio) sends along after `#moved=` |
| Weather fetch | URL builders, `alignPrecipitation` (rain under the hour it falls in), `fetchWeatherData`, `refreshSilently`, lazy `ensureEnsembleLoaded` |
| Day curve | `curveSvg`, `nightSvg`: the main chart on a computer and the popup's Temperature tab; `dayCurve`, `renderReadout` |
| Detail chart | `CHART_TABS` config, `mountChartTabs` SVG component |
| Detail popup content | **all thresholds/word tables** (`*_WORDS`, `THUNDER_*`, `POLLEN_LEVELS`, `AQI_BANDS`…), hour tiles, AQ/pollen |
| Day popup — aggregation and wording | day-scoped thresholds (`PRECIP_WINDOW_*`, `SUMMARY_*`…), aggregation, summary sentence, day tiles |
| Detail popup (hour/day) | open/close/navigate, focus trap, drag-to-dismiss, delegated triggers |
| Search + autocomplete | geocoding, combobox keyboard/ARIA |
| Geolocation on load | saved location first, else geolocate, else empty state |

## Code conventions (match existing code)

- `const` arrow functions, 4-space indent, single quotes, template-literal HTML
  rendered via `innerHTML`. Event delegation on containers (`rail`,
  `uiForecastList`, `detailBodyEl`) — don't attach per-card listeners.
- **Strings:** new user-visible text goes in `TXT` (English only), including
  aria-labels; word scales in `TXT.words`, their numeric bounds in the threshold tables.
- **Tunables:** new cutoffs/thresholds are named `UPPER_SNAKE` constants at the
  top of "Detail popup content" (hour) or "Day popup" (day-only), word scales as `[upperBound, word]` tables read by `wordFor()`.
- **Null safety:** read API arrays via `hourlyValue`/`dailyValue`/`fmtOr`;
  missing data renders `DASH` or hides the tile (return `''`), never `NaN`/`undefined`.
- **Escaping:** any API/user string into `innerHTML` goes through `escapeHtml`
  (defined in "Search + autocomplete"; geocoding names etc.). `formatUv` can return `<1` → use `uvTextHtml`.
- **Async races:** capture `const target = lastCoords` before awaiting; drop the
  result if `lastCoords !== target`. Main fetch uses `AbortController`.
  Secondary data (AQ, ensemble) is best-effort: failure → `null`, UI still works.
- **New Open-Meteo variable:** add to the URL builder in "Weather fetch", then
  update README "Data sources". Keep request count per location low. If its docs say
  "preceding hour", it belongs in `PRECEDING_HOUR_KEYS`.
- **CSS:** tokens on `:root`; the colours of a photo come from `SKIES`, which `applyBackground`
  writes into `--glass-rgb`, `--sheet-rgb`, `--desk-card-rgb`, `--page-*-rgb` and `--shade` (no `color-mix`: old iPhones).
  A phone and a computer have different layouts, split at `768px` (mobile-first); the smaller steps only adjust sizes. `:hover` only inside
  `@media (hover: hover)`. Animations need a `prefers-reduced-motion` fallback.
  Text is always white — a changed colour in `SKIES` is measured on the screen: 4.5 for small text, 3 for large text and icons.
- **A11y:** clickable non-buttons get `role="button" tabindex="0"` + Enter/Space;
  popups keep focus trap + Esc + focus restore; combobox keeps `aria-activedescendant`.
- **Mobile/iOS:** inputs stay ≥16px on touch (no zoom-on-focus); respect
  `env(safe-area-inset-*)`; popups are a window in the middle on every size.

## Known quirks

- No CSS framework. `styles.css` opens with an inlined subset of Tailwind
  Preflight (the page was built on it); keep it first — layout depends on it
  (`line-height: 1.5`, `svg { display: block }`, button/input resets, `p` margins).
- `.gitignore` commits only `.claude/skills/`, `.claude/hooks/`, `.claude/settings.json`,
  `.claude/launch.json`; `settings.local.json` etc. stay private.

## Branches

| Branch | From | Merges into | Purpose |
| :-- | :-- | :-- | :-- |
| `main` | — | — | Production: GitHub Pages serves it at `weather.ivanovp.site`. Only release and hotfix merges. |
| `develop` | `main` | — | Integration; the base for PRs. |
| `feature/<name>` | `develop` | `develop` | One feature, fix or docs change per branch. |
| `hotfix/<name>` | `main` | `main` and `develop` | Urgent fix to production. |
| `experiment/<name>` | `develop` | never | Trying uncertain ideas; no PR. |

- Never commit directly to `main` or `develop`.
- `main` is the user's only: never push to it, open a PR into it or merge into it.
- Open PRs only into `develop`, and only after the user has said yes. The user reviews and merges.
- Never force-push and never use `--no-verify` (deny rules in `.claude/settings.json`).
- `.claude/hooks/guard.mjs` asks or refuses before a risky git command;
  it is a shared copy, not changed here.

## Ask first (always)

Three things are the user's call, never yours. Ask, wait for the answer, then act.

1. **What goes into `develop`.** On your own `feature/*` branch commit and push without
   asking, once the checks pass (subject ≤ 60 chars, imperative, body = what & why).
   Before opening the PR into `develop`: show what changed (files + a short summary),
   what was and was not checked, and ask. On any other branch ask before each commit
   and push.
2. **When unsure.** Unclear request, two reasonable ways to do it, a product or
   wording decision, or something in the existing code that looks wrong → ask one
   short question with your recommendation first. Don't guess and don't build
   both. Pure implementation details you can decide from the code: decide, and
   mention them in the report.
3. **Breaking changes.** Anything that changes what existing users already have:
   - `localStorage['weatherLastLocation']` key or schema (`v: 1`): a change needs
     a migration that reads the old shape;
   - URLs: domain/`CNAME`, file names, `manifest.json` (`start_url`, `scope`, name,
     icons) — an installed PWA keeps the old ones;
   - removing or renaming a feature, changing units, defaults or how a value is computed;
   - a new data host, third-party script or font, or anything in "Hard rules".
   Say what breaks for whom and how you'd migrate, then wait.

Staging and showing diffs is fine. Before editing, check `git status`: there may be
the user's own uncommitted work; leave unrelated changes alone and never revert them.

## Checks

No test suite. Verify in a browser:

```sh
py -m http.server 8000     # Windows here: `python` is a Store stub, use `py`
```

Open <http://localhost:8000> (geolocation needs localhost/HTTPS, not `file://`).
Use `/smoke-test` for the standard check, `/release` before shipping.

On every pull request GitHub checks the syntax of `app.js`, `manifest.json` and that both tags have `?v=dev`
(`.github/workflows/check.yml`). It does not open the page: the browser check stays yours.

## Documentation

| File | For | Keep in sync when |
| :-- | :-- | :-- |
| `README.md` | everyone, English | a feature, data source, threshold, limit or setup step changes |
| `RELEASE_NOTES.md` | the people who use it, Bulgarian | every change they will notice |
| `CLAUDE.md` | Claude Code, English | architecture or rules change |

- `RELEASE_NOTES.md`: a dated entry at the top (`## 📅 <date>`, plain words, no tech terms) ending with a
  "За Viber"-style code block ready to paste, app link last.
- The README has the same look in all the user's apps: centred header (icon, name, one bold line, badges), a note
  with the link, pictures, then ✨ 🧱 🚀 🔁 📚 📁 🗺️ ⚠️ in this order; long text goes into `<details>`.
- Pictures in `docs/screenshots/` show only public city weather, up to 200 KB each (WebP, phones 585 px wide);
  refresh them after visible UI changes.

## Working with the user

- Reply in the user's language (Bulgarian); code, comments, commits and docs in English
  (except `RELEASE_NOTES.md`, which is Bulgarian).
- Short answers. Plan as a task list, then do it; for features use `/feature` (spec first).
- Report honestly: what changed (file + section), what was verified and how, what
  was NOT verified. Never claim a check you didn't run.
- Phones first: check UI at 360, 375 (short, 375×667), 390 and 393 px and on desktop
  ≥ 768 px.
- The repo is public: no secrets, personal data or private screenshots in it.
