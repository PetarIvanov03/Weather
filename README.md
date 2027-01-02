<div align="center">

<img src="assets/icon.png" width="88" alt="" />

# Weather · weather.ivanovp.site

**A phone-first weather app with a picture for every sky.**<br />
Live conditions, the next 24 hours and 14 days ahead, and the week that just passed.

[![Open the app](https://img.shields.io/badge/▶_open_the_app-2a4d6d?style=for-the-badge)](https://weather.ivanovp.site)
&nbsp;
[![Deploy](https://github.com/PetarIvanov03/weather/actions/workflows/pages.yml/badge.svg)](https://github.com/PetarIvanov03/weather/actions/workflows/pages.yml)

Vanilla JavaScript &nbsp;·&nbsp; Hand-written CSS &nbsp;·&nbsp; Open-Meteo &nbsp;·&nbsp; PWA &nbsp;·&nbsp; GitHub Pages

</div>

<br />

> [!NOTE]
> **Live at https://weather.ivanovp.site.** Nothing to install and no account: open it, or add it to the home screen as an app.

<p align="center">
  <img src="docs/screenshots/main.webp" width="250" alt="Current conditions, a sentence for the day, the next hours and four cards" />
  &nbsp;&nbsp;
  <img src="docs/screenshots/hour.webp" width="250" alt="Hour window with a chart and compact tiles" />
  &nbsp;&nbsp;
  <img src="docs/screenshots/past.webp" width="250" alt="The past 7 days" />
</p>

<p align="center">
  <img src="docs/screenshots/desktop.webp" width="780" alt="Desktop layout: the sky in a window, one curve for the next 24 hours and the 14 days" />
</p>

<p align="center"><sub>Pictures from a public city.</sub></p>

## ✨ Highlights

**Everyday use**
- 🌤️ **At a glance:** temperature in °C, condition, high/low and feels-like over a photo that matches the weather and the time of day.
- 💬 **One sentence for the day**, such as "Fog until 13:00. Rain from 15:00 to 19:00."
- 🕐 **Next 24 hours:** a strip of hours on a phone, one curve on a computer, with the night darker in it. Pick an hour to see its rain, wind and UV.
- 📅 **14 days ahead** with a low/high bar per day, and **the past 7 days** one tap away.
- 🔎 **Tap for detail:** every hour and every day opens a short window with a smooth chart and a few small tiles.
- 📍 **Remembers your city**, or finds you with geolocation on the first visit.

**Built to be easy to read**
- 🔠 **White text on every sky:** each photo has its own card colour and shade, so that words and icons stay readable in fog and snow too.
- 🧩 **Only what matters:** visibility, thunderstorms, snow and UV tiles appear only when they are relevant.
- 🎞️ **A sky that moves, quietly:** sun rays, clouds, mist, rain, snow or stars. It rests in a hidden tab and behind an open window, and everything respects `prefers-reduced-motion`.
- 📱 **Phone first:** checked at 360–393 px, with its own layout from 768 px up that fits one screen.

**Built to be simple**
- 🪶 **No framework, no build step, no backend, no API keys** — three source files served as they are.
- 🔄 **Silent refresh** when you come back after 10 minutes; the clock keeps ticking in between.
- 📲 **Installable PWA** with its own icon and link preview.

## 🧱 How it is built

| Layer | Choice |
| :-- | :-- |
| Frontend | One page: `index.html`, `app.js`, `styles.css` — vanilla JS, hand-written CSS, no dependencies |
| Data | [Open-Meteo](https://open-meteo.com/) (forecast, air quality, ensemble, geocoding), [BigDataCloud](https://www.bigdatacloud.com/) (reverse geocoding) |
| Hosting | GitHub Pages on a custom domain (`CNAME`) |

```mermaid
flowchart LR
  B[Browser<br/>index.html + app.js] -->|forecast, past days| F[Open-Meteo Forecast]
  B -->|AQI + pollen| Q[Open-Meteo Air Quality]
  B -->|on first day popup| E[Open-Meteo Ensemble]
  B -->|search| G[Open-Meteo Geocoding]
  B -->|place name| R[BigDataCloud]
  P[GitHub Pages] --> B
```

Everything runs in the browser. Open-Meteo needs no key, so there is nothing to hide and no server to run.

<details>
<summary><b>Design decisions</b></summary>
<br />

- **No framework and no build step.** Plain HTML, vanilla JS and hand-written CSS (with a small inlined reset), no third-party scripts. The app is one page with a handful of components and no shared state beyond the current forecast, so a framework would add a build pipeline and a dependency tree for no behaviour that isn't already straightforward. The cost is manual DOM updates and no type checking; at a larger scope that trade flips.
- **Fully client-side, because the API needs no key.** A keyed weather API would have forced a proxy layer purely to keep the key off the client. With Open-Meteo the whole app is a static deploy: no server, no secrets, no cold starts.
- **Contrast follows the weather, not a theme toggle.** Text is always light because it sits on a picture. The `SKIES` table in `app.js` has one row per photo: the colour of its cards, the tint the photo is multiplied by and the strength of the shade behind the main number. They are measured to give small text a contrast of about 4.5. A theme toggle would only let the user pick the unreadable combination.
- **Cache-busting via `?v=`.** The Pages CDN caches `app.js` and `styles.css` for about ten minutes while `index.html` always revalidates. Every release puts its number in `?v=` on both tags, so fresh HTML fetches the matching JS and CSS at once.
- **The computer has its own layout.** From 768 px up the photo stands in a window, the hours become one curve and the 14 days a column beside them, without scrolling the page on a common laptop screen.
- **One canvas for the moving sky.** `SKY_FX` says what moves on each photo. Soft things (clouds, mist, rays) are drawn at a low resolution, which nobody sees and the battery does.
- **Windows stay short.** Tiles show a title, one value and a line at most, two per row; a tile that would be left alone in its row is widened instead of leaving a hole. Tiles that rarely matter only appear when they do.

</details>

<details>
<summary><b>Detail popups</b></summary>
<br />

They open in a window in the middle of the screen. On a phone the first tap on an hour picks it and shows its rain, wind and UV under the strip; a second tap, or a tap on that line, opens the window. A tap on a day opens its window at once. On a computer the first click on a day shows it in the curve and the second one, or "Details", opens the window; a click on the curve opens that hour. The hour and day windows share a tabbed chart (`mountChartTabs`: temperature, precipitation, wind — smooth monotone curves that never overshoot the data; touch or point at an hour for its values, feels-like among them).

- **Hour popup** — hero (icon, condition, temperature, feels-like), a ±12-hour chart, then tiles: precipitation (amount + chance), wind (speed, compass point, gusts), humidity and UV (daytime only). Visibility appears only below 4 km, an *estimated* thunderstorm risk only at "moderate" or above, snow only when it is falling. Air quality (European AQI value, band and scale) follows when the data covers that hour; pollen only when a species is above "Low".
- **Day popup** — a generated summary sentence with the high and low, the chart for that day, a scrollable hour strip (tap an hour for its popup, "← Back" returns), then tiles: precipitation (total + chance, wet windows listed when there are any), wind (max speed, compass point, gusts), the feels-like range, UV only when protection is advised (peak + protection window), thunder and snow only when relevant, the sun (arc with today's position, sunrise, sunset, day length) and forecast confidence. Air quality shows the day's worst AQI; pollen each species' daily peak above "Low".
- **Past 7 days** — a tab above the list of days, yesterday on top: icon, precipitation that fell, strongest wind, and a low/high bar scaled to that week. Rows are not clickable.

**Derived client-side**, not returned by any API: thunderstorm risk (CAPE + lifted index + weather code), the day summary, precipitation windows (merged runs of wet hours), the UV protection window, the visibility words, the sun-arc position, and ensemble spread → confidence level.

**Rain under the right hour** — Open-Meteo gives precipitation, snowfall and their probability for the hour that *ended* at the time label. The app moves them one hour earlier when the forecast arrives (`alignPrecipitation`), so the 14:00 card shows what falls between 14:00 and 15:00, and a wet window of 14:00–18:00 ends at 18:00. The icon moves with them whenever something falls.

**Tuning thresholds** — every cutoff is a named constant near the top of the "Rendering" / "Detail popup content" / "Day popup" sections of `app.js`:
- Main screen: a chance of rain is coloured and gets a bar in the curve from `PRECIP_NOTABLE_PCT` (20%); the wind bar is full at `WIND_BAR_FULL` (60 km/h)
- Thunderstorm risk: `THUNDER_CAPE_STEPS` / `THUNDER_LI_STEPS` (CAPE in J/kg, lifted index in °C; an explicit thunder `weather_code` floors it at "moderate")
- Pollen bands: `POLLEN_LEVELS` (grains/m³ — rough, widely used thresholds, not a medical reference); listed from `POLLEN_NOTABLE_FROM`
- Forecast confidence: `ENSEMBLE_SPREAD_HIGH_C` / `ENSEMBLE_SPREAD_MEDIUM_C` (p90−p10 of members' daily mean temperature, °C); the tile shows a skeleton while loading and hides if the request fails
- Visibility tile: `VISIBILITY_TILE_BELOW_KM`; UV tile and protection window: `UV_PROTECTION_FROM`
- Word scales are `[upper bound, word]` tables read by `wordFor()`; the words themselves live in `TXT.words`

<p align="center">
  <img src="docs/screenshots/day.webp" width="250" alt="Day popup: a sentence for the day, its chart, its hours and a few tiles" />
</p>

**Attribution** — popups end with "Weather data by Open-Meteo.com", plus "Air quality: CAMS ENSEMBLE (Copernicus) via Open-Meteo" when that hour or day actually shows air-quality or pollen data.

</details>

<details>
<summary><b>Data sources</b></summary>
<br />

All client-side, all free, no keys.

| API | Used for |
| :-- | :-- |
| [Open-Meteo Forecast](https://open-meteo.com/en/docs) | `current`, `hourly` and `daily` conditions for the main screen and the popups — temperature, precipitation, wind, humidity, visibility, UV, CAPE/lifted index, sun times and day length — 14 days, `forecast_days=14&timezone=auto` |
| [Open-Meteo Forecast](https://open-meteo.com/en/docs) (past days) | Daily weather code, high/low, precipitation sum and max wind for the last 7 days (`past_days=7&forecast_days=0`) — fetched only once the "Past 7 days" tab first opens for a location; after a failure there is a "Try again" button |
| [Open-Meteo Air Quality](https://open-meteo.com/en/docs/air-quality-api) | European AQI and pollen — fetched alongside the main forecast, `forecast_days=5` |
| [Open-Meteo Ensemble](https://open-meteo.com/en/docs/ensemble-api) | `ecmwf_ifs025` (51 members) hourly temperature for the day popup's confidence tile — fetched only once a day popup first opens for a location |
| [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api) | City search and autocomplete |
| [BigDataCloud Reverse Geocoding](https://www.bigdatacloud.com/free-api/free-reverse-geocode-to-city-api) | Place name for browser geolocation coordinates |

Conditions and icons are mapped from [WMO weather interpretation codes](https://open-meteo.com/en/docs#weather_variable_documentation). In-flight requests are cancelled with `AbortController` when a new search starts; secondary data (air quality, ensemble, past days) is best-effort and never blocks the main screen.

**Backgrounds.** `bgCategory()` maps the WMO code to one of six categories (clear, partly cloudy, overcast, fog, rain, snow); `timeBucket()` picks day / night / sunrise / sunset with a ±45 min window around that day's sunrise and sunset; `pickBackground()` falls back to `-day` / `-night` when a category has no sunrise/sunset photo; `applyBackground()` crossfades two layers, sets the colours of that photo (`SKIES`) and starts what moves on it (`SKY_FX`).

</details>

<details>
<summary><b>Implementation notes</b></summary>
<br />

- **iOS Safari** — text inputs are 16 px on touch screens, so Safari doesn't zoom on focus
- **Safe areas** — `viewport-fit=cover` makes `env(safe-area-inset-*)` real: the page pads the top for the notch (an installed iOS PWA draws under the status bar), the bottom and, in landscape, the sides are padded too
- **Stacking** — the search row sits above the fade-in sections, which create their own stacking contexts, so the autocomplete dropdown isn't painted beneath the main number
- **No text selection** — like a native app, text can't be selected or copied (and iOS shows no long-press callout); the search input stays selectable
- **Localisation** — English only; every string lives in one `TXT` object in `app.js`

</details>

## 🚀 Getting started

<details>
<summary><b>1. Run it locally</b></summary>
<br />

No build step and nothing to install. Serve the folder with any static server. Geolocation needs `http://localhost` or HTTPS, not `file://`:

```bash
py -m http.server 8000     # or: python3 -m http.server 8000 / npx serve
```

Then open <http://localhost:8000>. To try it on a phone on the same Wi-Fi, open `http://<your PC's LAN IP>:8000` (geolocation does not work there without HTTPS; use search).

</details>

<details>
<summary><b>2. Production</b></summary>
<br />

Every push to `main` is published to [weather.ivanovp.site](https://weather.ivanovp.site) by [`pages.yml`](.github/workflows/pages.yml) and gets a number by itself, `2026.12.1`, with a page under [Releases](https://github.com/PetarIvanov03/weather/releases). The number also replaces `?v=dev` in `index.html`, so that phones take the new files at once.

In **Settings → Pages** the source is **GitHub Actions** and the custom domain is `weather.ivanovp.site`.

</details>

There are no keys and no settings.

## 🔁 Workflow

- **Git flow:** `feature/*` → `develop` → `main`, plus `hotfix/*` from `main` into both. `main` is the live site.
- **Checks:** every pull request is checked by GitHub ([`check.yml`](.github/workflows/check.yml)): the script has no syntax errors, the manifest is valid and both tags have `?v=dev`, which the release replaces. How it looks and feels is checked by hand.

## 📚 Documentation

| File | For | What is in it |
| :-- | :-- | :-- |
| [README.md](README.md) | everyone | This page |
| [RELEASE_NOTES.md](RELEASE_NOTES.md) | the people who use it | What's new, in Bulgarian, with a ready-to-paste Viber message |
| [CLAUDE.md](CLAUDE.md) | AI-assisted development | Architecture, rules and conventions in detail |
| [SECURITY.md](SECURITY.md) | everyone | How to report a weakness |

## 📁 Project structure

```
index.html          markup, PWA and link-preview meta
app.js              all logic: fetching, rendering, icons, backgrounds, popups, search
styles.css          all styling: cards, phone and computer layout, windows
manifest.json       PWA manifest
assets/
  backgrounds/      16 category × time-of-day WebP pictures, generated with AI
  fonts/            Inter and its licence
  icons/            favicon, apple-touch and PWA icon sizes
  icon.png          app icon
  og-image.png      link-preview image
docs/screenshots/   pictures for this page
CNAME               custom domain for GitHub Pages
.github/            check and template for pull requests
```

## 🗺️ Roadmap

1. **A better wind-direction visual** — direction is text only (e.g. "NW") for now

## ⚠️ Known limits

1. No automated tests; changes are checked by hand on phone and desktop widths
2. English only, with no language switching
3. Forecast accuracy is whatever Open-Meteo provides; there is no second source to cross-check against

The 16 backgrounds were generated with AI for this app. They are the author's own and not for reuse. The font is [Inter](https://github.com/rsms/inter), under the [Open Font License](assets/fonts/LICENSE.txt).

<br />

<p align="center"><sub>Built with AI assistance (Claude Code). <a href="CLAUDE.md">CLAUDE.md</a> documents the conventions it follows.</sub></p>
