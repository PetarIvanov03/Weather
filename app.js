document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;

    /* =====================================================================
       UI strings
       ===================================================================== */
    const TXT = {
        next24: 'Next 24 hours',
        chartHint: 'Move over an hour for wind, rain and UV',
        chartLabel: 'Temperature by hour',
        details: 'Details',
        detailsFor: (hour) => `Details for ${hour}`,
        rain: 'Rain',
        none: 'none',
        wind: 'Wind',
        windNote: (word, from) => `${word}, from ${from}`,
        uvMaxToday: (uv) => `max ${uv} today`,
        daylightNote: (duration) => `${duration} daylight`,
        dewPoint: 'dew point',
        feelsLike: 'Feels like',
        kmh: 'km/h',
        today: 'Today',
        now: 'Now',
        high: 'H',
        low: 'L',
        uv: 'UV',
        compass: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'],
        yourLocation: 'Your Location',
        dayRowLabel: (day, cond, hi, lo) => `${day}, ${cond}, high ${hi}°, low ${lo}°`,
        // An en-dash between negatives ("-8–-1") is unreadable, so those spell it out
        tempRange: (lo, hi) => (lo < 0 || hi < 0) ? `${degText(lo)} to ${degText(hi)}` : `${lo}–${hi}°`,
        chartAria: (tab, series, min, max, from, to) => `${tab}. ${series} ${min} to ${max}, ${from} to ${to}`,
        uvLevels: ['Low', 'Moderate', 'High', 'Very High', 'Extreme'],
        loadingLocate: 'Locating you…',
        loadingFetch: 'Fetching weather data…',
        errTitle: 'Something went wrong',
        errMsg: 'Could not load weather data. Check your connection and try again.',
        errRetry: 'Try again',
        searchErr: 'Could not search for that city. Check your connection and try again.',
        emptyTitle: 'No location set',
        emptyMsg: 'Search for a city above to see the weather.',
        notFoundTitle: 'Location not found',
        notFoundMsg: (q) => `No results for “${q}”. Try a different search.`,
        noMatches: 'No matches found',
        back: 'Back',
        close: 'Close',
        previous: 'Previous',
        next: 'Next',
        chartTabsLabel: 'Chart metric',
        chartNoData: 'No data for this period',
        chartTabs: {
            temperature: 'Temperature',
            precipitation: 'Precipitation',
            wind: 'Wind',
        },
        detail: {
            feelsLike: 'Feels like',
            confidenceLevels: { high: 'High', medium: 'Medium', low: 'Low' },
            precipitation: 'Precipitation',
            chance: 'Chance',
            dry: 'Dry',
            snow: 'Snow',
            wind: 'Wind',
            gusts: 'Gusts',
            humidity: 'Humidity',
            visibility: 'Visibility',
            uvIndex: 'UV Index',
            thunder: 'Thunderstorm risk',
            estimated: 'Estimated',
            thunderLevels: { none: 'None', low: 'Low', moderate: 'Moderate', high: 'High' },
            airQuality: 'Air quality',
            aqiLabel: 'European AQI',
            aqUnavailable: 'Air quality forecast covers about 4–5 days.',
            pollen: 'Pollen',
            pollenSpecies: {
                alder_pollen: 'Alder',
                birch_pollen: 'Birch',
                grass_pollen: 'Grass',
                mugwort_pollen: 'Mugwort',
                olive_pollen: 'Olive',
                ragweed_pollen: 'Ragweed',
            },
            report: 'Report a problem',
            attribution: {
                weather: 'Weather data by',
                openMeteo: 'Open-Meteo.com',
                airQuality: 'Air quality:',
                cams: 'CAMS ENSEMBLE (Copernicus)',
                viaOpenMeteo: 'via Open-Meteo',
            },
        },
        day: {
            hours: 'Hours',
            summary: {
                base: (cond, range) => `${cond}, ${range}.`,
                baseNoTemp: (cond) => `${cond}.`,
                rainWord: 'Rain',
                snowWord: 'Snow',
                likelyWord: 'likely',
                possibleWord: 'possible',
                precipWindow: (what, word, range, amount) => `${what} ${word} ${range}${amount ? ` (${amount})` : ''}.`,
                smallChance: (p) => `Small chance of rain (${p}%).`,
                gusts: (v) => `Gusts up to ${v} ${TXT.kmh}.`,
                highUv: (v) => `High UV, peaking at ${v}.`,
                thunder: (word) => `${word} thunderstorm risk.`,
                snow: (cm) => `${cm} cm of snow expected.`,
            },
            sun: 'Sun',
            sunrise: 'Sunrise',
            sunset: 'Sunset',
            daylight: 'Daylight',
            protection: (range) => `Protection recommended ${range}`,
            aqiMax: 'Max European AQI',
            pollenPeak: 'daily peak',
            confidenceTile: {
                title: 'Forecast confidence',
                range: (p10, p90) => `Most forecasts: ${p10 === p90 ? degText(p10) : TXT.tempRange(p10, p90)} (a wider range means less certainty)`,
            },
        },
        past: {
            yesterday: 'Yesterday',
            dry: 'dry',
            loading: 'Loading the past week…',
            error: 'Could not load the past days.',
            rowLabel: (day, cond, hi, lo, mm, wind) => `${day}, ${cond}, high ${hi}°, low ${lo}°, ${mm} mm, wind up to ${wind} ${TXT.kmh}`,
        },
        chartSeries: {
            temp: 'Temp',
            feelsLike: 'Feels like',
            precipAmount: 'Amount',
            precipChance: 'Chance',
            wind: 'Wind',
            gusts: 'Gusts',
        },
        // The line under the temperature
        nowSummary: {
            kinds: { sun: 'Clear', partly: 'Partly cloudy', cloud: 'Cloudy', fog: 'Fog', rain: 'Rain', snow: 'Snow', thunder: 'Thunderstorm' },
            now: (what) => `${what}.`,
            until: (what, hour) => `${what} until ${hour}.`,
            allTime: (what, night) => `${what} all ${night ? 'night' : 'day'}.`,
            window: (what, sure, from, to) => `${what}${sure ? '' : ' possible'} from ${from} to ${to}.`,
            dryAfter: 'Dry after that.',
            noRain: (night) => `No rain ${night ? 'tonight' : 'today'}.`,
        },
        // Words for the [upper bound, word] tables; the bounds themselves live
        // with the other thresholds in "Detail popup content" / "Day popup"
        words: {
            wind: { light: 'light', moderate: 'moderate', strong: 'strong' },
            visibility: { veryPoor: 'Very poor', poor: 'Poor', moderate: 'Moderate', good: 'Good' },
            pollen: { low: 'Low', moderate: 'Moderate', high: 'High', veryHigh: 'Very high' },
            aqi: { good: 'Good', fair: 'Fair', moderate: 'Moderate', poor: 'Poor', veryPoor: 'Very poor', extremelyPoor: 'Extremely poor' },
        },
    };

    // WMO weather_code -> condition name
    const CONDITIONS = {
        0: 'Clear Sky', 1: 'Mainly Clear', 2: 'Partly Cloudy', 3: 'Overcast',
        45: 'Fog', 48: 'Depositing Rime Fog',
        51: 'Light Drizzle', 53: 'Moderate Drizzle', 55: 'Dense Drizzle',
        56: 'Light Freezing Drizzle', 57: 'Dense Freezing Drizzle',
        61: 'Slight Rain', 63: 'Moderate Rain', 65: 'Heavy Rain',
        66: 'Light Freezing Rain', 67: 'Heavy Freezing Rain',
        71: 'Slight Snow Fall', 73: 'Moderate Snow Fall', 75: 'Heavy Snow Fall', 77: 'Snow Grains',
        80: 'Slight Rain Showers', 81: 'Moderate Rain Showers', 82: 'Violent Rain Showers',
        85: 'Slight Snow Showers', 86: 'Heavy Snow Showers',
        95: 'Thunderstorm', 96: 'Thunderstorm with Slight Hail', 99: 'Thunderstorm with Heavy Hail',
    };

    /* =====================================================================
       WMO code groups
       ===================================================================== */
    const RAIN_CODES = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82];
    const SNOW_CODES = [71, 73, 75, 77, 85, 86];
    const THUNDER_CODES = [95, 96, 99];
    const FOG_CODES = [45, 48];

    const getWeatherCondition = (code) => CONDITIONS[code] || '—';

    /* =====================================================================
       Weather icon set (day/night aware) — one cloud shape for all, big and
       bright enough to be read on the cards of every sky. Colours are CSS
       tokens (--ic-*). Moon is a single clean glyph.
       ===================================================================== */
    const getIconType = (code, isDay) => {
        if (SNOW_CODES.includes(code)) return 'snow';
        if (THUNDER_CODES.includes(code)) return 'thunder';
        if (RAIN_CODES.includes(code)) return 'rain';
        if (FOG_CODES.includes(code)) return 'fog';
        if (code === 3) return 'cloud';
        if (code === 2) return isDay ? 'partly' : 'partlyNight';
        return isDay ? 'sun' : 'moon';
    };

    const CLOUD_PATH = 'M9.5 22a6 6 0 0 1-.5-12 8.4 8.4 0 0 1 16-1.4A6.8 6.8 0 0 1 24.5 22z';
    const MOON_PATH = 'M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z';
    const iconCloud = (y, color = '--ic-cloud') => `<path transform="translate(0 ${y})" d="${CLOUD_PATH}" fill="var(${color})"/>`;
    const iconMoon = (transform) => `<path transform="${transform}" d="${MOON_PATH}" fill="var(--ic-moon)"/>`;
    const iconLines = (d, color) => `<path d="${d}" fill="none" stroke="var(${color})" stroke-width="3" stroke-linecap="round"/>`;
    const iconSun = (x, y, r) => {
        const rays = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
            const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180);
            const at = (d) => `${(x + c * (r + d)).toFixed(1)} ${(y + s * (r + d)).toFixed(1)}`;
            return `<path d="M${at(4)}L${at(6.4)}"/>`;
        }).join('');
        return `<g fill="var(--ic-sun)" stroke="var(--ic-sun)" stroke-width="2.6" stroke-linecap="round">
            <circle cx="${x}" cy="${y}" r="${r}" stroke="none"/>${rays}</g>`;
    };

    const ICONS = {
        sun: iconSun(17, 17, 7.5),
        moon: iconMoon('translate(3 3) scale(1.15)'),
        cloud: iconCloud(5),
        partly: iconSun(22, 11, 5) + iconCloud(8),
        partlyNight: iconMoon('translate(14 0) scale(.75)') + iconCloud(8),
        rain: iconCloud(-1, '--ic-wet') + iconLines('M11 26l-1.5 5M18 26l-1.5 5M25 26l-1.5 5', '--ic-rain'),
        snow: `${iconCloud(-1, '--ic-wet')}<g fill="var(--ic-snow)"><circle cx="10" cy="27" r="2.4"/>
            <circle cx="17" cy="31" r="2.4"/><circle cx="24" cy="27" r="2.4"/></g>`,
        fog: `<path transform="translate(3 -1) scale(.82)" d="${CLOUD_PATH}" fill="var(--ic-cloud)"/>`
            + iconLines('M6 23h22M10 29.5h15', '--ic-cloud'),
        thunder: `${iconCloud(-1, '--ic-wet')}<path d="M18.5 19l-6 8h4.2l-2 6.5 8-9.5h-4.4l2.6-5z" fill="var(--ic-sun)"/>`,
    };
    const getIcon = (code, isDay, size) =>
        `<svg width="${size}" height="${size}" viewBox="0 0 34 34" aria-hidden="true">${ICONS[getIconType(code, isDay)]}</svg>`;

    /* =====================================================================
       Background selection: condition category + time-of-day bucket → photo.
       Every photo has its own colours (SKIES). 16 photos exist locally; the four "always day/night" conditions fall
       back sunrise→day, sunset→night. Missing → gradient.
       ===================================================================== */
    // One row per photo. The text is always white, so the colours follow the sky:
    // glass = cards, window and shade behind the words; tone = the photo is
    // multiplied by it (mixed with white: `lift` = how much of it is left);
    // shade = how strong the soft shade behind the hero is (0..1);
    // y = which part of the tall photo the wide window on a computer shows (%).
    const SKIES = {
        'clear-day':             { glass: '#1e4e8b', tone: '#6d7ea0', lift: 0.26, shade: 0.60, y: 6 },
        'clear-night':           { glass: '#1f3a56', tone: '#e6eaf0', lift: 0.46, shade: 0.50, y: 41 },
        'clear-sunrise':         { glass: '#3a4d7c', tone: '#74809f', lift: 0.50, shade: 0.66, y: 62 },
        'clear-sunset':          { glass: '#513c5e', tone: '#9b8ba0', lift: 0.46, shade: 0.58, y: 94 },
        'fog-day':               { glass: '#394759', tone: '#7d8a9e', lift: 0.46, shade: 0.62, y: 26 },
        'fog-night':             { glass: '#2b343f', tone: '#e6eaf0', lift: 0.46, shade: 0.50, y: 26 },
        'overcast-day':          { glass: '#434b58', tone: '#737a87', lift: 0.46, shade: 0.66, y: 26 },
        'overcast-night':        { glass: '#2f3640', tone: '#dfe3ea', lift: 0.46, shade: 0.55, y: 30 },
        'partly-cloudy-day':     { glass: '#264f7a', tone: '#5b7596', lift: 0.46, shade: 0.80, y: 26 },
        'partly-cloudy-night':   { glass: '#1d3763', tone: '#a9b6cf', lift: 0.50, shade: 0.62, y: 38 },
        'partly-cloudy-sunrise': { glass: '#4a4563', tone: '#827e95', lift: 0.46, shade: 0.64, y: 34 },
        'partly-cloudy-sunset':  { glass: '#4b3d63', tone: '#8f86a3', lift: 0.50, shade: 0.62, y: 62 },
        'rain-day':              { glass: '#35465a', tone: '#8593a5', lift: 0.46, shade: 0.58, y: 26 },
        'rain-night':            { glass: '#2b323c', tone: '#dfe3ea', lift: 0.46, shade: 0.55, y: 40 },
        'snow-day':              { glass: '#2e4966', tone: '#687c98', lift: 0.46, shade: 0.68, y: 26 },
        'snow-night':            { glass: '#2d3c50', tone: '#dfe5ee', lift: 0.46, shade: 0.50, y: 46 },
    };

    const hexToRgb = (hex) => [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16));
    // `share` of colour a, the rest is colour b
    const mixRgb = (a, b, share) => a.map((v, k) => Math.round(v * share + b[k] * (1 - share)));
    const WHITE = [255, 255, 255], BLACK = [0, 0, 0];

    const BG_FILES = new Set([
        'clear-day', 'clear-sunrise', 'clear-sunset', 'clear-night',
        'partly-cloudy-day', 'partly-cloudy-sunrise', 'partly-cloudy-sunset', 'partly-cloudy-night',
        'overcast-day', 'overcast-night',
        'fog-day', 'fog-night',
        'rain-day', 'rain-night',
        'snow-day', 'snow-night',
    ]);

    const GRAD = {
        clear: 'linear-gradient(160deg, oklch(62% 0.045 60), oklch(54% 0.05 40) 55%, oklch(68% 0.03 75))',
        'partly-cloudy': 'linear-gradient(160deg, oklch(55% 0.035 220), oklch(48% 0.04 90) 55%, oklch(60% 0.03 210))',
        overcast: 'linear-gradient(160deg, oklch(45% 0.02 250), oklch(38% 0.018 245) 55%, oklch(50% 0.018 255))',
        rain: 'linear-gradient(160deg, oklch(42% 0.025 245), oklch(33% 0.025 250) 55%, oklch(47% 0.02 240))',
        snow: 'linear-gradient(160deg, oklch(60% 0.012 240), oklch(52% 0.015 235) 55%, oklch(66% 0.008 245))',
        fog: 'linear-gradient(160deg, oklch(50% 0.01 250), oklch(44% 0.01 245) 55%, oklch(55% 0.008 255))',
        night: 'linear-gradient(160deg, oklch(24% 0.02 265), oklch(15% 0.015 260) 55%, oklch(30% 0.025 260))',
    };

    const bgCategory = (code) => {
        if (SNOW_CODES.includes(code)) return 'snow';
        if (RAIN_CODES.includes(code) || THUNDER_CODES.includes(code)) return 'rain';
        if (FOG_CODES.includes(code)) return 'fog';
        if (code === 3) return 'overcast';
        if (code === 2) return 'partly-cloudy';
        return 'clear'; // 0, 1
    };

    // Minutes-since-midnight from an ISO local time "....THH:MM"
    const toMin = (iso) => parseInt(iso.slice(11, 13), 10) * 60 + parseInt(iso.slice(14, 16), 10);

    const timeBucket = (nowMin, srMin, ssMin) => {
        const w = 45; // ± window (minutes) around sunrise / sunset
        if (Math.abs(nowMin - srMin) <= w) return 'sunrise';
        if (Math.abs(nowMin - ssMin) <= w) return 'sunset';
        if (nowMin > srMin && nowMin < ssMin) return 'day';
        return 'night';
    };

    const pickBackground = (category, bucket) => {
        let name = `${category}-${bucket}`;
        if (BG_FILES.has(name)) return name;
        if (bucket === 'sunrise') name = `${category}-day`;
        else if (bucket === 'sunset') name = `${category}-night`;
        if (BG_FILES.has(name)) return name;
        if (BG_FILES.has(`${category}-day`)) return `${category}-day`;
        return null;
    };

    // Crossfade: two stacked layers each for the full-bleed photo (phone) AND the
    // photo in the window (computer). Fades on first load and every image change;
    // a no-op when the same scene is requested (e.g. re-render).
    const wideLayout = window.matchMedia('(min-width: 768px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const bgEl = document.getElementById('bg');
    const windowPhotoEl = document.querySelector('.panel-photo');
    const pageLayers = [document.getElementById('bg-a'), document.getElementById('bg-b')];
    const windowLayers = [document.getElementById('pp-a'), document.getElementById('pp-b')];
    let bgFront = 0;
    let currentBgValue = null;
    let currentScene = null;   // name of the photo on screen, key into SKIES and SKY_FX

    const applyBackground = (name, category, bucket) => {
        const colors = SKIES[name] || SKIES['overcast-day'];
        const glass = hexToRgb(colors.glass);
        const setVar = (key, rgb) => root.style.setProperty(key, rgb.join(' '));
        setVar('--glass-rgb', glass);
        setVar('--sheet-rgb', mixRgb(glass, BLACK, 0.88));
        setVar('--desk-card-rgb', mixRgb(glass, WHITE, 0.93));
        setVar('--page-top-rgb', mixRgb(glass, WHITE, 0.58));
        setVar('--page-bottom-rgb', mixRgb(glass, WHITE, 0.70));
        root.style.setProperty('--shade', colors.shade);

        const tint = `rgb(${mixRgb(hexToRgb(colors.tone), WHITE, colors.lift).join(',')})`;
        const photo = (y) => (name
            ? `linear-gradient(${tint}, ${tint}), url('assets/backgrounds/${name}.webp') center ${y}%/cover no-repeat`
            : (bucket === 'night' ? GRAD.night : (GRAD[category] || GRAD.overcast)));
        const value = photo(colors.y);
        currentScene = name;
        startSky();
        if (value === currentBgValue) return; // no needless re-fade
        currentBgValue = value;

        const back = 1 - bgFront;
        pageLayers[back].style.background = photo(50);
        windowLayers[back].style.background = value;
        [pageLayers, windowLayers].forEach((layers) => layers.forEach((el) => { el.style.backgroundBlendMode = 'multiply'; }));
        // Force reflow so the opacity transition runs from the new image
        void bgEl.offsetWidth;
        pageLayers[back].style.opacity = '1';
        windowLayers[back].style.opacity = '1';
        pageLayers[bgFront].style.opacity = '0';
        windowLayers[bgFront].style.opacity = '0';
        bgFront = back;
    };

    /* =====================================================================
       Moving sky — one canvas between the photo and the cards. Stronger for
       the first seconds, then a calm movement. It stands still while the tab
       is hidden or a popup is open, and does not exist with reduced motion.
       ===================================================================== */
    // sun: its place on the photo [x, y] (0..1), `up` = it rises from below;
    // rays: their strength; clouds, mist: [colour, opacity]; lamp: a street light
    const SKY_FX = {
        'clear-day':             { sun: [0.86, 0.145], tint: '255,240,200', rays: 1 },
        'clear-night':           { stars: true },
        'clear-sunrise':         { sun: [0.5, 1.02], tint: '255,204,150', rays: 0.6, up: true },
        'clear-sunset':          { sun: [0.53, 0.97], tint: '255,176,110', rays: 0.8, up: true },
        'fog-day':               { mist: ['232,238,245', 0.17] },
        'fog-night':             { mist: ['170,182,198', 0.13], lamp: [0.67, 0.42] },
        'overcast-day':          { clouds: ['236,240,246', 0.15] },
        'overcast-night':        { clouds: ['150,160,176', 0.12] },
        'partly-cloudy-day':     { sun: [0.98, -0.02], tint: '255,244,214', rays: 0.7, clouds: ['255,255,255', 0.17] },
        'partly-cloudy-night':   { clouds: ['190,204,230', 0.12] },
        'partly-cloudy-sunrise': { sun: [0.42, 0.24], tint: '255,190,130', rays: 0.5, clouds: ['255,214,190', 0.13] },
        'partly-cloudy-sunset':  { sun: [0.5, 1.02], tint: '255,176,120', rays: 0.6, up: true, clouds: ['255,206,180', 0.12] },
        'rain-day':              { rain: true, clouds: ['190,202,216', 0.12] },
        'rain-night':            { rain: true, clouds: ['130,140,154', 0.12] },
        'snow-day':              { snow: true },
        'snow-night':            { snow: true },
    };
    const SKY_FADE_MS = 500;
    const PHOTO_RATIO = 9 / 16;
    const TAU = Math.PI * 2;
    const easeOut = (k) => 1 - (1 - Math.max(0, Math.min(1, k))) ** 3;
    const randomBetween = (a, b) => a + Math.random() * (b - a);

    let sky = null;      // { canvas, g, scene, fx, t, last, w, h, dpr, bits }
    let skyRaf = 0;

    // A soft cloud made of round puffs, drawn once per colour
    const cloudSprites = {};
    const cloudSprite = (rgb, flat) => {
        const key = rgb + flat;
        if (cloudSprites[key]) return cloudSprites[key];
        const canvas = document.createElement('canvas');
        const W = 420, H = 210;
        canvas.width = W; canvas.height = H;
        const g = canvas.getContext('2d');
        for (let i = 0; i < 26; i++) {
            const a = i / 26;
            const x = W * (0.2 + 0.6 * a);
            const r = (flat ? 44 : 34) + 40 * Math.sin(a * Math.PI) * (0.6 + 0.4 * Math.sin(i * 2.3));
            const y = H * (flat ? 0.5 : 0.56) + (flat ? 10 : 24) * Math.sin(i * 1.7);
            const puff = g.createRadialGradient(x, y, 0, x, y, r);
            puff.addColorStop(0, `rgba(${rgb},0.34)`);
            puff.addColorStop(1, `rgba(${rgb},0)`);
            g.fillStyle = puff;
            g.fillRect(0, 0, W, H);
        }
        cloudSprites[key] = canvas;
        return canvas;
    };

    const drawGlow = (g, x, y, r, rgb, alpha) => {
        if (alpha <= 0 || r <= 0) return;
        const glow = g.createRadialGradient(x, y, 0, x, y, r);
        [[0, 1], [0.25, 0.45], [0.6, 0.12], [1, 0]].forEach(([at, k]) => glow.addColorStop(at, `rgba(${rgb},${alpha * k})`));
        g.fillStyle = glow;
        g.fillRect(x - r, y - r, 2 * r, 2 * r);
    };

    // Everything that falls, shines or floats, for one size of the sky
    const seedSky = (fx, w, h) => {
        const density = Math.min(2.4, w * h / 330000);
        const many = (count, make) => Array.from({ length: Math.round(count * density) }, make);
        const cloudCount = w > 700 ? 8 : 5;
        return {
            flakes: fx.snow && many(95, () => {
                const z = Math.random() ** 1.6;   // depth: near flakes are bigger and faster
                return { x: Math.random(), y: Math.random(), z, r: 1.1 + z * 3, v: 24 + z * 58, s: randomBetween(0, TAU), w: randomBetween(0.5, 1.3), a: 0.5 + z * 0.45 };
            }),
            drops: fx.rain && many(100, () => {
                const z = Math.random();
                return { x: Math.random() * 1.2, y: Math.random(), l: 12 + z * 18, v: 620 + z * 420, a: 0.16 + z * 0.26 };
            }),
            stars: fx.stars && many(120, () => ({
                x: Math.random(), y: Math.random() ** 1.5 * 0.95, r: randomBetween(0.5, 1.5), s: randomBetween(0, TAU), w: randomBetween(0.6, 1.8), from: randomBetween(0.1, 2.2),
            })),
            clouds: fx.clouds && Array.from({ length: cloudCount }, (_, i) => ({
                x: (i + randomBetween(0.1, 0.7)) / cloudCount, y: randomBetween(-0.08, 0.22), s: randomBetween(0.8, 1.5), v: randomBetween(5, 12), a: randomBetween(0.7, 1),
            })),
            mist: fx.mist && Array.from({ length: 7 }, (_, i) => ({
                x: Math.random(), y: i / 6, s: randomBetween(1.5, 2.2), v: (i % 2 ? -1 : 1) * randomBetween(8, 16), a: randomBetween(0.7, 1),
            })),
        };
    };

    const drawSun = ({ g, fx, t, w, h }, [x, photoY]) => {
        const e = easeOut(t / 2.6);
        const y = fx.up ? photoY + (1 - e) * 90 : photoY;
        const small = Math.min(w, h), R = Math.hypot(w, h);
        g.fillStyle = `rgba(10,24,48,${0.3 * (1 - easeOut(t / 1.8))})`;
        g.fillRect(0, 0, w, h);
        drawGlow(g, x, y, small * (0.5 + 0.7 * e) * (1 + 0.05 * Math.sin(t * 0.8)), fx.tint,
            0.5 * e + 0.25 * Math.sin(Math.min(1, t / 2.6) * Math.PI));

        // Rays turn away from the sun, strong at first and faint later; the
        // outer ones are weaker, so that no edge is seen
        const middle = Math.atan2(h * 0.5 - y, w * 0.45 - x);
        const strength = fx.rays * (0.05 + 0.12 * Math.sin(Math.min(1, t / 3.6) * Math.PI));
        const turn = -0.5 * (1 - e) + 0.05 * Math.sin(t * 0.16);
        for (let i = 0; i < 7; i++) {
            const angle = middle + (i - 3) * 0.27 + turn;
            const width = 0.05 + 0.03 * Math.sin(i * 2.1 + t * 0.3);
            const ray = g.createRadialGradient(x, y, 0, x, y, R * 0.85);
            ray.addColorStop(0, `rgba(${fx.tint},${strength * 0.25 * (1 - ((i - 3) / 3.7) ** 2)})`);
            ray.addColorStop(1, `rgba(${fx.tint},0)`);
            g.fillStyle = ray;
            for (let j = 1; j <= 8; j++) {
                g.beginPath();
                g.moveTo(x, y);
                g.arc(x, y, R, angle - width * j / 4.2, angle + width * j / 4.2);
                g.fill();
            }
        }

        // One spot of light crosses the screen when the app opens
        const s = (t - 0.3) / 2.8;
        if (s > 0 && s < 1) {
            const k = s * s * (3 - 2 * s);
            const toX = fx.up ? w * 0.3 : -w * 0.1, toY = fx.up ? -h * 0.1 : h * 0.8;
            drawGlow(g, x + (toX - x) * k, y + (toY - y) * k, small * 0.55, fx.tint, 0.34 * Math.sin(s * Math.PI));
        }
    };

    const drawClouds = ({ g, fx, t, w, h, bits }) => {
        const sprite = cloudSprite(fx.clouds[0], false);
        bits.clouds.forEach((c) => {
            const cw = 420 * c.s * (w > h ? 1.3 : 0.8), ch = cw / 2, span = w + cw;
            const x = ((c.x * span + c.v * t + 130 * easeOut(t / 3.5)) % span) - cw;
            g.globalAlpha = fx.clouds[1] * c.a * easeOut(t / 1.5) * 2;
            g.drawImage(sprite, x, c.y * h, cw, ch);
        });
        g.globalAlpha = 1;
    };

    const drawMist = ({ g, fx, t, w, h, bits }) => {
        const e = easeOut(t / 4);
        const sprite = cloudSprite(fx.mist[0], true);
        g.fillStyle = `rgba(${fx.mist[0]},${0.3 * (1 - e)})`;
        g.fillRect(0, 0, w, h);
        bits.mist.forEach((m) => {
            const cw = w * m.s, ch = Math.min(h * 0.4, 300), span = w + cw;
            const x = ((((m.x * span + m.v * t + Math.sign(m.v) * 110 * e) % span) + span) % span) - cw;
            g.globalAlpha = Math.min(1, (fx.mist[1] + 0.34 * (1 - e)) * m.a * 1.6);
            g.drawImage(sprite, x, m.y * h - ch / 2, cw, ch);
        });
        g.globalAlpha = 1;
    };

    const drawSnow = ({ g, t, w, h, bits }) => {
        const wind = 90 * (1 - Math.exp(-t / 1.4));
        const W = w + 20, H = h + 20;
        g.fillStyle = '#fff';
        bits.flakes.forEach((q) => {
            const x = ((q.x * w + (wind + 6 * t) * (0.4 + q.z) + 14 * Math.sin(t * q.w + q.s)) % W + W) % W - 10;
            const y = (q.y * H + q.v * (t + 1.2 * (1 - Math.exp(-t)))) % H - 10;
            g.globalAlpha = q.a * easeOut(t / 1.2);
            g.beginPath();
            g.arc(x, y, q.r, 0, TAU);
            g.fill();
        });
        g.globalAlpha = 1;
    };

    const drawRain = ({ g, t, w, h, bits }) => {
        const slant = 0.16, H = h + 60;
        g.strokeStyle = '#e6f0fb';
        g.lineWidth = 1.3;
        g.lineCap = 'round';
        bits.drops.forEach((q) => {
            const y = (q.y * H + q.v * t) % H - 40;
            const x = q.x * w - (y + 40) * slant;
            g.globalAlpha = q.a * easeOut(t / 1.6);
            g.beginPath();
            g.moveTo(x, y);
            g.lineTo(x - q.l * slant, y + q.l);
            g.stroke();
        });
        g.globalAlpha = 1;
    };

    const drawStars = ({ g, t, w, h, bits }) => {
        g.fillStyle = '#fff';
        bits.stars.forEach((q) => {
            g.globalAlpha = easeOut((t - q.from) / 0.9) * (0.55 + 0.4 * Math.sin(t * q.w + q.s));
            g.beginPath();
            g.arc(q.x * w, q.y * h, q.r, 0, TAU);
            g.fill();
        });
        g.globalAlpha = 1;

        // A falling star every 13 seconds
        const s = ((t - 1.3) % 13) / 0.9;
        if (t <= 1.3 || s >= 1) return;
        const odd = Math.floor((t - 1.3) / 13) % 2;
        const x = w * (odd ? 0.35 : 0.95) - s * w * 0.55, y = h * (odd ? 0.1 : 0.05) + s * h * 0.2;
        const tailX = x + 90, tailY = y - 90 * h * 0.2 / (w * 0.55);
        const tail = g.createLinearGradient(x, y, tailX, tailY);
        tail.addColorStop(0, `rgba(255,255,255,${Math.sin(s * Math.PI)})`);
        tail.addColorStop(1, 'rgba(255,255,255,0)');
        g.strokeStyle = tail;
        g.lineWidth = 2;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(tailX, tailY);
        g.stroke();
    };

    const drawSky = () => {
        const { g, fx, t, w, h, dpr, bits, scene } = sky;
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.clearRect(0, 0, w, h);
        // A place on the photo → a place on the screen (background-size: cover)
        const spot = ([px, py]) => {
            const W = Math.max(w, h * PHOTO_RATIO), H = W / PHOTO_RATIO;
            const shown = sky.canvas.parentElement === windowPhotoEl ? SKIES[scene].y / 100 : 0.5;
            return [px * W - (W - w) / 2, py * H - (H - h) * shown];
        };
        if (fx.sun) drawSun(sky, spot(fx.sun));
        if (fx.lamp) {
            const [x, y] = spot(fx.lamp);
            drawGlow(g, x, y, Math.min(w, h) * 0.6, '255,226,170', (0.2 + 0.03 * Math.sin(t * 0.9)) * easeOut(t / 2.5));
        }
        if (bits.clouds) drawClouds(sky);
        if (bits.mist) drawMist(sky);
        if (bits.flakes) drawSnow(sky);
        if (bits.drops) drawRain(sky);
        if (bits.stars) drawStars(sky);
    };

    // Soft light needs few pixels; flakes, drops and stars need them all
    const sizeSky = () => {
        const host = sky.canvas.parentElement;
        const w = host.clientWidth, h = host.clientHeight;
        if (!w || !h) return false;
        if (sky.w === w && sky.h === h) return true;
        const sharp = sky.fx.snow || sky.fx.rain || sky.fx.stars;
        sky.dpr = sharp ? Math.min(2, window.devicePixelRatio || 1) : 0.42;
        sky.w = w; sky.h = h;
        sky.canvas.width = w * sky.dpr;
        sky.canvas.height = h * sky.dpr;
        sky.bits = seedSky(sky.fx, w, h);
        return true;
    };

    const skyFrame = (now) => {
        skyRaf = 0;
        if (!sky || document.hidden || detailOpen || currentState !== 'none') { if (sky) sky.last = 0; return; }
        if (sizeSky()) {
            // A long pause must not become a jump
            sky.t += sky.last ? Math.min(0.1, (now - sky.last) / 1000) : 0;
            sky.last = now;
            drawSky();
        }
        skyRaf = requestAnimationFrame(skyFrame);
    };
    const wakeSky = () => { if (sky && !skyRaf) skyRaf = requestAnimationFrame(skyFrame); };

    const fadeCanvas = (canvas, from, to) => canvas.animate([{ opacity: from }, { opacity: to }],
        { duration: SKY_FADE_MS, easing: 'ease-in-out', fill: to ? 'none' : 'forwards' });

    const stopSky = () => {
        if (!sky) return;
        const { canvas } = sky;
        sky = null;
        if (reducedMotion.matches) canvas.remove();
        else fadeCanvas(canvas, 1, 0).onfinish = () => canvas.remove();
    };

    // The canvas lives behind the whole page on a phone, in the window on a computer
    const startSky = () => {
        if (reducedMotion.matches || !SKY_FX[currentScene]) { stopSky(); return; }
        const host = wideLayout.matches ? windowPhotoEl : bgEl;
        if (!sky || sky.scene !== currentScene) {
            stopSky();
            const canvas = document.createElement('canvas');
            canvas.className = 'sky-fx';
            sky = { canvas, g: canvas.getContext('2d'), scene: currentScene, fx: SKY_FX[currentScene], t: 0, last: 0, w: 0, h: 0 };
            host.append(canvas);
            fadeCanvas(canvas, 0, 1);
        } else if (sky.canvas.parentElement !== host) {
            host.append(sky.canvas);
        }
        wakeSky();
    };
    wideLayout.addEventListener('change', () => { if (currentScene) startSky(); });
    reducedMotion.addEventListener('change', () => { if (currentScene) startSky(); });
    document.addEventListener('visibilitychange', wakeSky);

    /* =====================================================================
       Formatting helpers (24-hour everywhere; API times already local)
       ===================================================================== */
    const getUvLevel = (uv) => uv < 3 ? 0 : uv < 6 ? 1 : uv < 8 ? 2 : uv < 11 ? 3 : 4;
    const getUvLabel = (uv) => TXT.uvLevels[getUvLevel(uv)];
    // Round to the nearest integer, but never report a non-zero UV as "0"
    const formatUv = (uv) => (uv > 0 && Math.round(uv) === 0) ? '<1' : String(Math.round(uv));
    // "−3°" with a real minus sign; a dash when unknown
    const degText = (v) => (v == null || !isFinite(v) ? DASH : `${Math.round(v) < 0 ? '−' : ''}${Math.abs(Math.round(v))}°`);
    const getCompass = (deg) => TXT.compass[Math.round(deg / 45) % 8];

    const formatHour = (iso) => iso.slice(11, 13) + ':00';        // "15:00"
    const formatClock = (iso) => iso.slice(11, 16);                // "06:12"

    const formatLocalTime = (iso, offsetSeconds) => {
        const clock = iso.slice(11, 16);
        const oh = offsetSeconds / 3600;
        const sign = oh >= 0 ? '+' : '-';
        const abs = Math.abs(oh);
        const hh = Math.trunc(abs);
        const mm = Math.round((abs - hh) * 60);
        return `${clock} GMT${sign}${hh}${mm ? ':' + String(mm).padStart(2, '0') : ''}`;
    };

    const getDayName = (dateStr, index) => {
        if (index === 0) return TXT.today;
        // Noon avoids any date rollover when the locale formats the weekday
        const d = new Date(dateStr + 'T12:00:00');
        return new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(d);
    };

    // "23 Sep" from a "YYYY-MM-DD" date string; noon-anchored like getDayName
    const formatMonthDay = (dateStr) => {
        const d = new Date(dateStr + 'T12:00:00');
        return `${d.getDate()} ${new Intl.DateTimeFormat('en-US', { month: 'short' }).format(d)}`;
    };

    /* =====================================================================
       DOM references
       ===================================================================== */
    const searchInput = document.getElementById('weather-search-input');
    const searchBtn = document.getElementById('weather-search-btn');
    const locateBtn = document.getElementById('locate-btn');
    const weatherCard = document.getElementById('weather-card');

    const stateScreen = document.getElementById('state-screen');
    const stateLoading = document.getElementById('state-loading');
    const stateError = document.getElementById('state-error');
    const stateEmpty = document.getElementById('state-empty');
    const loadingMessage = document.getElementById('loading-message');
    const errorTitleEl = document.getElementById('error-title');
    const errorMessage = document.getElementById('error-message');
    const errorRetry = document.getElementById('error-retry');
    const emptyTitle = document.getElementById('empty-title');
    const emptyMessage = document.getElementById('empty-message');

    const uiCity = document.getElementById('weather-city');
    const uiLocalTime = document.getElementById('weather-localtime');
    const uiTemp = document.getElementById('weather-temp');
    const uiCondition = document.getElementById('weather-condition');
    const uiHiLo = document.getElementById('weather-hilo');
    const uiFeels = document.getElementById('weather-feels');
    const uiSummaries = document.querySelectorAll('[data-now-summary]');
    const uiUv = document.getElementById('weather-uv');
    const uiUvNote = document.getElementById('uv-note');
    const uiUvBar = document.getElementById('uv-bar');
    const uiWind = document.getElementById('weather-wind');
    const uiWindNote = document.getElementById('wind-note');
    const uiWindBar = document.getElementById('wind-bar');
    const uiHumidity = document.getElementById('weather-humidity');
    const uiDewPoint = document.getElementById('dew-point');
    const uiHumidityBar = document.getElementById('humidity-bar');
    const uiSun = document.getElementById('weather-sun');
    const uiDaylight = document.getElementById('daylight');
    const uiSunBar = document.getElementById('sun-bar');
    const uiForecastList = document.getElementById('weather-forecast-list');
    const uiForecastTabs = document.getElementById('forecast-tabs');
    const rail = document.getElementById('hourly-rail');
    const uiPickedHour = document.getElementById('picked-hour');
    const uiReadout = document.getElementById('day-readout');
    const uiDetailsBtn = document.getElementById('details-btn');
    const uiDayChart = document.getElementById('day-chart');
    uiDetailsBtn.textContent = TXT.details;
    uiDayChart.setAttribute('aria-label', TXT.chartLabel);

    let lastRender = null;   // { data, meta } — last successful payload
    let lastAction = null;   // re-run by the error screen's "Try again"
    let fetchAbortController = null;
    let lastFetchTime = 0;      // Date.now() of the last successful weather fetch
    let lastCoords = null;      // { lat, lon, meta } — target of a background refresh
    let refreshInFlight = false;
    let clockTimer = null;
    let ensembleRequestedFor = null;   // the lastCoords object a fetch has been started/completed for
    let ensembleLoading = false;

    /* =====================================================================
       Selector — one pale box (or line) per group that slides from the old
       choice to the new one, instead of jumping
       ===================================================================== */
    const SLIDE_MS = 300;
    const SLIDE_EASE = 'cubic-bezier(.32,.72,.24,1)';

    // `chosen` is a child of `box`; null takes the selector away
    const slideTo = (box, chosen, animate = true) => {
        let thumb = box.querySelector(':scope > .thumb');
        if (!chosen || !chosen.offsetWidth) { if (thumb) thumb.remove(); return; }
        let from = null;
        if (thumb) {
            const s = getComputedStyle(thumb);   // where it is now, also in the middle of a slide
            from = { left: s.left, top: s.top, width: s.width, height: s.height };
            thumb.getAnimations().forEach((a) => a.cancel());
        } else {
            thumb = document.createElement('i');
            thumb.className = 'thumb';
            thumb.setAttribute('aria-hidden', 'true');
            box.append(thumb);
        }
        const to = { left: `${chosen.offsetLeft}px`, top: `${chosen.offsetTop}px`, width: `${chosen.offsetWidth}px`, height: `${chosen.offsetHeight}px` };
        Object.assign(thumb.style, to);
        if (from && animate && !reducedMotion.matches) thumb.animate([from, to], { duration: SLIDE_MS, easing: SLIDE_EASE });
    };

    // Mouse: the vertical wheel scrolls the hours sideways
    rail.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
            rail.scrollLeft += e.deltaY;
            e.preventDefault();
        }
    }, { passive: false });

    /* =====================================================================
       State screens
       ===================================================================== */
    let currentState = 'none';

    const showState = (name, message, title) => {
        currentState = name;
        [stateLoading, stateError, stateEmpty].forEach((el) => {
            el.classList.add('hidden');
            el.style.display = '';
        });
        if (name === 'none') {
            stateScreen.classList.add('hidden');
            weatherCard.classList.remove('hidden');
            return;
        }
        weatherCard.classList.add('hidden');
        stateScreen.classList.remove('hidden');
        const panel = { loading: stateLoading, error: stateError, empty: stateEmpty }[name];
        panel.classList.remove('hidden');
        panel.style.display = 'flex';

        if (name === 'loading') loadingMessage.textContent = message || TXT.loadingFetch;
        if (name === 'error') {
            errorTitleEl.textContent = TXT.errTitle;
            errorMessage.textContent = message || TXT.errMsg;
        }
        if (name === 'empty') {
            emptyTitle.textContent = title || TXT.emptyTitle;
            emptyMessage.textContent = message || TXT.emptyMsg;
        }
    };

    /* =====================================================================
       Rendering
       ===================================================================== */
    // Index into an hourly `time` array for the current hour: the last entry
    // at or before `currentTime`, clamped to a valid index.
    const currentHourIndex = (times, currentTime) => {
        let i = times.findIndex((x) => x > currentTime);
        if (i === -1) i = times.length;
        return Math.max(0, Math.min(i - 1, times.length - 1));
    };

    const PRECIP_NOTABLE_PCT = 20;   // from here on a chance is written in the rain colour and gets a bar in the chart
    const WIND_BAR_FULL = 60;        // km/h that fill the wind bar

    const setBar = (el, pct) => { el.style.width = `${Math.max(0, Math.min(100, pct)).toFixed(1)}%`; };

    // Every bar starts and ends on a whole pixel of the screen; otherwise rows
    // with the same bar look differently thick
    const BAR_PX = 6;
    const alignBars = () => {
        const ratio = window.devicePixelRatio || 1;
        const base = weatherCard.getBoundingClientRect().top + window.scrollY;   // the card itself may be sliding in
        const snap = (v) => Math.round(v * ratio) / ratio;
        const height = `${snap(BAR_PX)}px`;
        const bars = Array.from(weatherCard.querySelectorAll('.bar'));
        bars.forEach((el) => { el.style.transform = ''; el.style.height = height; });
        const tops = bars.map((el) => el.getBoundingClientRect().top + window.scrollY - base + weatherCard.offsetTop);
        bars.forEach((el, k) => {
            const scroll = el.closest('.forecast-scroll') ? uiForecastList.scrollTop : 0;
            const off = snap(tops[k] + scroll) - (tops[k] + scroll);
            if (Math.abs(off) > 0.01) el.style.transform = `translateY(${off.toFixed(3)}px)`;
        });
    };

    // The hours the main screen talks about: the next 24 from now
    const nextHours = () => {
        const { hourly, current } = lastRender.data;
        const start = currentHourIndex(hourly.time, current.time);
        return hourly.time.slice(start, start + 24).map((_, k) => start + k);
    };

    let pickedHour = null;   // ISO time of the chosen hour, null = now (survives a silent refresh)
    let pickedDate = null;   // date of the chosen day on a computer, null = today
    let forecastMode = 'next';   // 'next' = 14 days ahead, 'past' = the last 7

    const resetPicks = () => { pickedHour = null; pickedDate = null; forecastMode = 'next'; };

    const pickedHourIndex = () => {
        const hours = nextHours();
        const i = pickedHour ? lastRender.data.hourly.time.indexOf(pickedHour) : -1;
        return hours.includes(i) ? i : hours[0];
    };
    const pickedDayIndex = () => Math.max(0, lastRender.data.daily.time.indexOf(pickedDate));

    const chanceHtml = (pct, extraClass = '') =>
        `<span class="chance${pct < PRECIP_NOTABLE_PCT ? ' is-low' : ''}${extraClass}">${Math.round(pct)}%</span>`;

    const renderHourly = () => {
        const { hourly } = lastRender.data;
        const hours = nextHours();
        const kept = rail.scrollLeft;
        rail.innerHTML = hours.map((i, k) => {
            const name = k === 0 ? TXT.now : formatHour(hourly.time[i]);
            const temp = degText(hourlyValue('temperature_2m', i));
            const code = hourly.weather_code[i];
            const label = `${k === 0 ? TXT.now + ', ' : ''}${formatHour(hourly.time[i])}, ${temp}, ${getWeatherCondition(code)}`;
            return `
                <button type="button" class="hour-btn" data-hour-index="${i}" aria-label="${label}">
                    <span>${name}</span>
                    ${getIcon(code, hourly.is_day[i] === 1, 34)}
                    <b>${temp}</b>
                    ${chanceHtml(hourlyValue('precipitation_probability', i) || 0)}
                </button>`;
        }).join('');
        rail.scrollLeft = pickedHour ? kept : 0;
        renderPickedHour(false);
    };

    // The chosen hour: the selector and the line below the strip
    const renderPickedHour = (animate) => {
        const i = pickedHourIndex();
        let chosen = null;
        rail.querySelectorAll('.hour-btn').forEach((el) => {
            const on = Number(el.dataset.hourIndex) === i;
            el.setAttribute('aria-pressed', String(on));
            if (on) chosen = el;
        });
        slideTo(rail, chosen, animate);

        const isSnow = (hourlyValue('snowfall', i) || 0) > 0;
        const amount = isSnow ? hourlyValue('snowfall', i) : hourlyValue('precipitation', i);
        const uv = hourlyValue('uv_index', i);
        const item = (name, value) => `<span class="pick-item"><span>${name}</span><b>${value}</b></span>`;
        uiPickedHour.innerHTML = item(isSnow ? TXT.detail.snow : TXT.rain, amount > 0 ? fmtOr(amount, 1, isSnow ? ' cm' : ' mm') : TXT.none)
            + item(TXT.wind, fmtOr(hourlyValue('wind_speed_10m', i), 0, ` ${TXT.kmh}`))
            + item(TXT.uv, uv == null ? DASH : `${uvTextHtml(uv)}, ${getUvLabel(uv).toLowerCase()}`)
            + CHEVRON_SVG;
        uiPickedHour.dataset.hourIndex = i;
        uiPickedHour.setAttribute('aria-label', TXT.detailsFor(formatHour(lastRender.data.hourly.time[i])));
    };
    const CHEVRON_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';

    // Temperature color scale: cool ≤14°C → yellow 21°C → warm ≥33°C
    const tempColor = (temp) => {
        const stops = [
            [14, [ 64, 196, 209]],  // cool blue-green
            [21, [255, 210,  63]],  // yellow
            [33, [255,  94,  58]],  // warm red-orange
        ];
        const lerp = (a, b, f) => Math.round(a + (b - a) * f);
        const t = Math.max(stops[0][0], Math.min(stops[stops.length - 1][0], temp));
        for (let i = 0; i < stops.length - 1; i++) {
            const [t0, c0] = stops[i], [t1, c1] = stops[i + 1];
            if (t <= t1) {
                const f = (t - t0) / (t1 - t0);
                return `rgb(${lerp(c0[0], c1[0], f)}, ${lerp(c0[1], c1[1], f)}, ${lerp(c0[2], c1[2], f)})`;
            }
        }
        const last = stops[stops.length - 1][1];
        return `rgb(${last[0]}, ${last[1]}, ${last[2]})`;
    };

    // Low-high bar on a track spanning the whole list's range (rangeLo .. rangeLo + span)
    const tempRangeBarHtml = (lo, hi, rangeLo, span) => {
        const left = ((lo - rangeLo) / span * 100).toFixed(1);
        const width = ((hi - lo) / span * 100).toFixed(1);
        return `<span class="bar temp-bar"><i style="left: ${left}%; width: ${width}%; background: linear-gradient(90deg, ${tempColor(lo)}, ${tempColor(hi)});"></i></span>`;
    };

    const dayNameHtml = (name, date) => `<span class="day-name"><b>${name}</b><small>${formatMonthDay(date)}</small></span>`;

    const renderDaily = () => {
        const { daily } = lastRender.data;
        const days = daily.time.slice(0, 14).map((_, d) => d)
            .filter((d) => dailyValue('temperature_2m_min', d) != null && dailyValue('temperature_2m_max', d) != null);
        const rangeLo = Math.min(...days.map((d) => daily.temperature_2m_min[d]));
        const rangeHi = Math.max(...days.map((d) => daily.temperature_2m_max[d]));
        const span = Math.max(1, rangeHi - rangeLo);

        uiForecastList.innerHTML = days.map((d) => {
            const name = getDayName(daily.time[d], d);
            const lo = daily.temperature_2m_min[d], hi = daily.temperature_2m_max[d];
            const label = TXT.dayRowLabel(`${name} ${formatMonthDay(daily.time[d])}`, getWeatherCondition(daily.weather_code[d]), Math.round(hi), Math.round(lo));
            return `
                <button type="button" class="day-row" data-day-index="${d}" aria-label="${label}">
                    ${dayNameHtml(name, daily.time[d])}
                    ${getIcon(daily.weather_code[d], true, 28)}
                    ${chanceHtml(dailyValue('precipitation_probability_max', d) || 0)}
                    <span class="day-lo">${degText(lo)}</span>
                    ${tempRangeBarHtml(lo, hi, rangeLo, span)}
                    <b class="day-hi">${degText(hi)}</b>
                </button>`;
        }).join('');
    };

    // Past 7 days: yesterday on top, what fell and the strongest wind
    const renderPastDays = () => {
        const ready = pastDays && pastDays.for === lastCoords && pastDays.status === 'ready';
        const daily = ready ? pastDays.daily : null;
        const value = (key, k) => {
            const v = daily[key] ? daily[key][k] : null;
            return (v != null && isFinite(v)) ? v : null;
        };
        const days = ready
            ? daily.time.map((_, k) => k).filter((k) => value('temperature_2m_min', k) != null && value('temperature_2m_max', k) != null)
            : [];
        if (!days.length) {
            const failed = ready || (pastDays && pastDays.status === 'error');
            uiForecastList.innerHTML = `<div class="forecast-note" role="status"><p>${failed ? TXT.past.error : TXT.past.loading}</p>${
                failed ? `<button type="button" class="text-btn" data-past-retry>${TXT.errRetry}</button>` : ''}</div>`;
            return;
        }

        const rangeLo = Math.min(...days.map((k) => value('temperature_2m_min', k)));
        const rangeHi = Math.max(...days.map((k) => value('temperature_2m_max', k)));
        const span = Math.max(1, rangeHi - rangeLo);
        const yesterday = days[days.length - 1];
        const rows = days.slice().reverse().map((k) => {
            const date = daily.time[k];
            const name = k === yesterday ? TXT.past.yesterday : getDayName(date, -1);
            const code = value('weather_code', k);
            const lo = value('temperature_2m_min', k), hi = value('temperature_2m_max', k);
            const mm = value('precipitation_sum', k);
            const wind = value('wind_speed_10m_max', k);
            const label = TXT.past.rowLabel(`${name} ${formatMonthDay(date)}`, getWeatherCondition(code),
                Math.round(hi), Math.round(lo), fmtOr(mm, 1), fmtOr(wind, 0));
            return `
                <div class="past-row" role="listitem" aria-label="${label}">
                    ${dayNameHtml(name, date)}
                    ${getIcon(code, true, 28)}
                    <span class="day-name"><span class="chance${mm > 0 ? '' : ' is-low'}">${mm > 0 ? fmtOr(mm, 1, ' mm') : TXT.past.dry}</span><small>${fmtOr(wind, 0, ` ${TXT.kmh}`)}</small></span>
                    <span class="day-lo">${degText(lo)}</span>
                    ${tempRangeBarHtml(lo, hi, rangeLo, span)}
                    <b class="day-hi">${degText(hi)}</b>
                </div>`;
        }).join('');
        uiForecastList.innerHTML = `<div class="past-list" role="list">${rows}</div>`;
    };

    const markPickedDay = (animate) => {
        let chosen = null;
        const picked = pickedDayIndex();
        uiForecastList.querySelectorAll('.day-row').forEach((el) => {
            const on = wideLayout.matches && Number(el.dataset.dayIndex) === picked;
            if (wideLayout.matches) el.setAttribute('aria-pressed', String(on)); else el.removeAttribute('aria-pressed');
            if (on) chosen = el;
        });
        slideTo(uiForecastList, chosen, animate);
    };

    const markForecastTab = (animate) => {
        let chosen = null;
        uiForecastTabs.querySelectorAll('button').forEach((el) => {
            const on = el.dataset.mode === forecastMode;
            el.setAttribute('aria-pressed', String(on));
            if (on) chosen = el;
        });
        slideTo(uiForecastTabs, chosen, animate);
    };

    const renderForecast = () => {
        if (!lastRender) return;
        if (forecastMode === 'past') renderPastDays(); else renderDaily();
        markForecastTab(false);
        markPickedDay(false);
        alignBars();
    };

    const renderWeather = (data, meta) => {
        const current = data.current;
        const daily = data.daily;
        showState('none');   // first, so that everything below can measure itself

        // Background: condition category + local time-of-day bucket
        const category = bgCategory(current.weather_code);
        const nowMin = toMin(current.time);
        const srMin = toMin(daily.sunrise[0]);
        const ssMin = toMin(daily.sunset[0]);
        const bucket = timeBucket(nowMin, srMin, ssMin);
        applyBackground(pickBackground(category, bucket), category, bucket);

        uiCity.textContent = meta.country ? `${meta.name}, ${meta.country}` : meta.name;
        uiLocalTime.textContent = formatLocalTime(current.time, data.utc_offset_seconds || 0);

        uiTemp.textContent = degText(current.temperature_2m);
        uiCondition.textContent = getWeatherCondition(current.weather_code);
        uiHiLo.textContent = `${TXT.high} ${degText(daily.temperature_2m_max[0])} ${TXT.low} ${degText(daily.temperature_2m_min[0])}`;
        uiFeels.textContent = `${TXT.feelsLike} ${degText(current.apparent_temperature)}`;
        const say = nowSummary();
        uiSummaries.forEach((el) => { el.textContent = say; });

        // UV reads the current hour; the day's peak stays on the line below
        const hourly = data.hourly;
        const hourIdx = currentHourIndex(hourly.time, current.time);
        const uvMax = dailyValue('uv_index_max', 0);
        const uvHour = hourlyValue('uv_index', hourIdx);
        const uvNow = uvHour != null ? uvHour : uvMax;
        uiUv.textContent = uvNow != null ? `${formatUv(uvNow)}, ${getUvLabel(uvNow).toLowerCase()}` : DASH;
        uiUvNote.textContent = uvMax != null ? TXT.uvMaxToday(formatUv(uvMax)) : '';
        const uvPct = uvNow != null ? Math.min(100, uvNow / 11 * 100) : 0;
        setBar(uiUvBar, uvPct);
        uiUvBar.style.backgroundSize = uvPct > 0 ? `${100 / (uvPct / 100)}% 100%` : '100% 100%';

        const wind = current.wind_speed_10m;
        uiWind.textContent = `${Math.round(wind)} ${TXT.kmh}`;
        uiWindNote.textContent = TXT.windNote(wordFor(WIND_WORDS, wind), getCompass(current.wind_direction_10m));
        setBar(uiWindBar, wind / WIND_BAR_FULL * 100);

        uiHumidity.textContent = `${Math.round(current.relative_humidity_2m)}%`;
        uiDewPoint.textContent = `${TXT.dewPoint} ${degText(current.dew_point_2m)}`;
        setBar(uiHumidityBar, current.relative_humidity_2m);

        uiSun.textContent = `${formatClock(daily.sunrise[0])}–${formatClock(daily.sunset[0])}`;
        uiDaylight.textContent = TXT.daylightNote(formatDuration(dailyValue('daylight_duration', 0)));
        setBar(uiSunBar, ssMin > srMin ? (nowMin - srMin) / (ssMin - srMin) * 100 : 0);

        renderHourly();
        renderForecast();
        renderDayChart(true);
    };

    // One line for the rest of today (from 20:00 on, for the night): what it is
    // now and until when, then the wettest window
    const EVENING_FROM_HOUR = 20;
    const NIGHT_HOURS = 14;
    const nowSummary = () => {
        const S = TXT.nowSummary;
        const { hourly, current } = lastRender.data;
        const all = nextHours();
        if (!all.length) return '';
        const today = current.time.slice(0, 10);
        const evening = parseInt(current.time.slice(11, 13), 10) >= EVENING_FROM_HOUR;
        const hours = evening ? all.slice(0, NIGHT_HOURS) : all.filter((i) => hourly.time[i].slice(0, 10) === today);
        if (!hours.length) return '';

        const kind = (i) => getIconType(hourly.weather_code[i], true);
        const until = (i) => (i < hourly.time.length ? formatHour(hourly.time[i]) : '00:00');
        const last = hours[hours.length - 1];
        const word = (w) => (w.cm > 0 ? TXT.detail.snow : TXT.rain);

        const windows = precipitationWindows(hours);
        const wetNow = windows.length && windows[0].from === hours[0] ? windows[0] : null;
        const wettest = windows.filter((w) => w !== wetNow).sort((a, b) => (b.mm || 0) - (a.mm || 0))[0];
        const parts = [];

        if (wetNow) {
            parts.push(wetNow.to === last ? S.allTime(word(wetNow), evening) : S.until(word(wetNow), until(wetNow.to + 1)));
        } else {
            const now = S.kinds[kind(hours[0])];
            const change = hours.find((i) => kind(i) !== kind(hours[0]));
            const stays = change == null || (wettest && change >= wettest.from);
            parts.push(!stays ? S.until(now, until(change)) : wettest ? S.now(now) : S.allTime(now, evening));
        }

        if (wettest) {
            const sure = wettest.maxProb != null && wettest.maxProb >= PRECIP_WINDOW_PROB;
            parts.push(S.window(word(wettest), sure, formatHour(hourly.time[wettest.from]), until(wettest.to + 1)));
        } else if (wetNow) {
            if (wetNow.to !== last) parts.push(S.dryAfter);
        } else {
            const chance = maxOver(hours, 'precipitation_probability');
            const falls = hours.some((i) => FALLING_CODES.includes(hourly.weather_code[i]));
            if (chance != null && chance >= SUMMARY_SMALL_CHANCE_PCT) parts.push(TXT.day.summary.smallChance(Math.round(chance)));
            else if (!falls) parts.push(S.noRain(evening));
        }
        return parts.join(' ');
    };

    /* =====================================================================
       Last-location persistence (localStorage — static site, no cookies)
       ===================================================================== */
    const saveLastLocation = (lat, lon, meta) => {
        try {
            localStorage.setItem('weatherLastLocation', JSON.stringify({
                v: 1, lat, lon, name: meta.name, country: meta.country,
            }));
        } catch (e) { /* private mode / quota — non-fatal */ }
    };

    const readLastLocation = () => {
        try {
            const raw = localStorage.getItem('weatherLastLocation');
            if (!raw) return null;
            const p = JSON.parse(raw);
            if (p && p.v === 1 && typeof p.lat === 'number' && typeof p.lon === 'number') return p;
        } catch (e) { /* corrupt entry */ }
        return null;
    };

    // Until January 2027 the app was at ivanovp.site. The page that is there now sends its old phones here, with the
    // saved place after the #. A place that is already saved here stays.
    const takeMovedLocation = () => {
        const moved = /^#moved=(.+)$/.exec(window.location.hash);
        if (!moved) return;
        window.history.replaceState(null, '', window.location.pathname);
        if (readLastLocation()) return;
        try {
            localStorage.setItem('weatherLastLocation', decodeURIComponent(moved[1]));
        } catch (e) { /* private mode or a broken address: starts without a place */ }
    };

    /* =====================================================================
       Header clock — ticks between fetches so the time is never frozen
       ===================================================================== */
    const tickClock = () => {
        if (!lastRender || currentState !== 'none') return;
        const offset = lastRender.data.utc_offset_seconds || 0;
        // Shifting UTC by the location's offset gives its local wall clock
        const localIso = new Date(Date.now() + offset * 1000).toISOString();
        uiLocalTime.textContent = formatLocalTime(localIso, offset);
    };

    const stopClock = () => {
        if (clockTimer) { clearInterval(clockTimer); clockTimer = null; }
    };

    const startClock = () => {
        stopClock();
        if (document.visibilityState === 'hidden') return;
        clockTimer = setInterval(tickClock, 60000);
    };

    /* =====================================================================
       Weather fetch
       ===================================================================== */
    const REFRESH_AFTER_MS = 10 * 60 * 1000;

    const forecastUrl = (lat, lon) => 'https://api.open-meteo.com/v1/forecast'
        + `?latitude=${lat}&longitude=${lon}`
        + '&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,dew_point_2m,is_day'
        + '&hourly=temperature_2m,apparent_temperature,weather_code,is_day,precipitation,precipitation_probability,snowfall,'
        + 'wind_speed_10m,wind_gusts_10m,wind_direction_10m,relative_humidity_2m,visibility,uv_index,cape,lifted_index'
        + '&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,daylight_duration,'
        + 'uv_index_max,precipitation_sum,snowfall_sum,precipitation_probability_max,wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant'
        + '&forecast_days=14&timezone=auto';

    // Open-Meteo gives these for the hour that ENDS at the time label, while a
    // card on screen stands for the hour that STARTS there. They are moved one
    // row earlier once, on arrival, so everything that reads `hourly` finds
    // them under the hour in which they fall.
    const PRECEDING_HOUR_KEYS = ['precipitation', 'precipitation_probability', 'snowfall'];
    const FALLING_CODES = [...RAIN_CODES, ...SNOW_CODES, ...THUNDER_CODES];

    const alignPrecipitation = (data) => {
        if (!data || !data.hourly) return data;
        const nextRow = (arr) => [...arr.slice(1), null];   // nothing is known after the last hour
        const hourly = { ...data.hourly };
        PRECEDING_HOUR_KEYS.forEach((key) => { if (hourly[key]) hourly[key] = nextRow(hourly[key]); });
        // The weather code is for the moment itself, unless something falls: then
        // it is for the ended hour too, and the icon has to move with the chance.
        if (hourly.weather_code) {
            const codes = hourly.weather_code;
            hourly.weather_code = nextRow(codes).map((next, i) =>
                (next != null && (FALLING_CODES.includes(next) || FALLING_CODES.includes(codes[i]))) ? next : codes[i]);
        }
        return { ...data, hourly };
    };

    const airQualityUrl = (lat, lon) => 'https://air-quality-api.open-meteo.com/v1/air-quality'
        + `?latitude=${lat}&longitude=${lon}`
        + '&hourly=european_aqi,alder_pollen,birch_pollen,grass_pollen,mugwort_pollen,olive_pollen,ragweed_pollen'
        + '&forecast_days=5&timezone=auto';

    // Best-effort air quality fetch: failure of any kind (network, non-200,
    // empty body, abort) resolves to null instead of throwing.
    const fetchAirQualityData = async (lat, lon, signal) => {
        try {
            const response = await fetch(airQualityUrl(lat, lon), { signal });
            if (!response.ok) throw new Error('Failed to fetch air quality data.');
            const data = await response.json();
            return data && data.hourly ? data : null;
        } catch (err) {
            if (err.name !== 'AbortError') console.warn('Air quality fetch failed:', err);
            return null;
        }
    };

    // Verified live against Sofia (42.6977, 23.3219): ecmwf_ifs025 returns
    // HTTP 200, 51 members (temperature_2m + _member01..50), full hourly
    // (not 3-/6-hourly) coverage, and honours forecast_days=14 (336 rows).
    const ENSEMBLE_MODEL_ID = 'ecmwf_ifs025';

    const ensembleUrl = (lat, lon) => 'https://ensemble-api.open-meteo.com/v1/ensemble'
        + `?latitude=${lat}&longitude=${lon}`
        + `&hourly=temperature_2m&models=${ENSEMBLE_MODEL_ID}`
        + '&forecast_days=14&timezone=auto';

    // Heavy (51 members × 14 days) and only useful once a day popup is open,
    // so it is fetched lazily rather than alongside the main forecast.
    // Failure of any kind is silent: ensemble stays null and the day popup
    // simply has no confidence tile.
    const fetchEnsembleData = async (lat, lon) => {
        try {
            const response = await fetch(ensembleUrl(lat, lon));
            if (!response.ok) throw new Error('Failed to fetch ensemble data.');
            const data = await response.json();
            return data && data.hourly ? data : null;
        } catch (err) {
            console.warn('Ensemble fetch failed:', err);
            return null;
        }
    };

    // Kicks off the ensemble fetch the first time a popup opens for the
    // current location; a no-op on every later render for that same
    // location (guarded by reference identity, same trick as the AQ races).
    const ensureEnsembleLoaded = () => {
        if (!lastCoords || ensembleRequestedFor === lastCoords) return;
        ensembleRequestedFor = lastCoords;
        const target = lastCoords;
        ensembleLoading = true;
        fetchEnsembleData(target.lat, target.lon).then((ensemble) => {
            ensembleLoading = false;
            if (lastCoords !== target || !lastRender) return; // superseded by a newer location
            lastRender.ensemble = ensemble;
            refreshDetail();   // fills in the confidence tile if a popup is open
        });
    };

    // Past days: a separate, small daily-only request (same Forecast host),
    // made only when "Past 7 days" is first chosen for a location.
    // forecast_days=0 returns exactly the 7 days up to yesterday.
    const PAST_DAYS = 7;
    const pastDaysUrl = (lat, lon) => 'https://api.open-meteo.com/v1/forecast'
        + `?latitude=${lat}&longitude=${lon}`
        + '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max'
        + `&past_days=${PAST_DAYS}&forecast_days=0&timezone=auto`;

    let pastDays = null;   // { for: lastCoords it belongs to, status: 'loading'|'ready'|'error', daily }

    // Fetches once per location; a failed attempt is retried when it is chosen again
    const ensurePastDaysLoaded = () => {
        if (!lastCoords) return;
        if (pastDays && pastDays.for === lastCoords && pastDays.status !== 'error') return;
        const target = lastCoords;
        pastDays = { for: target, status: 'loading', daily: null };
        fetch(pastDaysUrl(target.lat, target.lon))
            .then((response) => {
                if (!response.ok) throw new Error('Failed to fetch past days.');
                return response.json();
            })
            .then((data) => {
                if (!data || !data.daily || !data.daily.time) throw new Error('Empty past days response.');
                if (lastCoords !== target) return;   // superseded by a newer location
                pastDays = { for: target, status: 'ready', daily: data.daily };
                renderForecast();
            })
            .catch((err) => {
                console.warn('Past days fetch failed:', err);
                if (lastCoords !== target) return;
                pastDays = { for: target, status: 'error', daily: null };
                renderForecast();
            });
    };

    const fetchWeatherData = async (lat, lon, meta) => {
        lastAction = () => fetchWeatherData(lat, lon, meta);
        showState('loading', TXT.loadingFetch);

        if (fetchAbortController) fetchAbortController.abort();
        fetchAbortController = new AbortController();
        const signal = fetchAbortController.signal;

        // Fired alongside the forecast request but never awaited before
        // rendering; attached to lastRender once the forecast lands (below).
        const aqPromise = fetchAirQualityData(lat, lon, signal);

        try {
            const response = await fetch(forecastUrl(lat, lon), { signal });
            if (!response.ok) throw new Error('Failed to fetch weather data.');
            const data = alignPrecipitation(await response.json());

            saveLastLocation(lat, lon, meta);
            const target = { lat, lon, meta };
            lastRender = { data, meta, airQuality: null, ensemble: null };
            lastFetchTime = Date.now();
            lastCoords = target;
            resetPicks();
            closeDetail(); // new location: any open popup's indices no longer apply
            renderWeather(data, meta);
            startClock();

            aqPromise.then((airQuality) => {
                if (lastCoords !== target) return; // a newer location won the race
                lastRender.airQuality = airQuality;
                refreshDetail();   // fills the AQ/pollen sections if a popup is open
            });
        } catch (err) {
            if (err.name === 'AbortError') return;
            console.error(err);
            showState('error', TXT.errMsg);
        }
    };

    // Background refresh when the tab is re-opened: no loading screen, no
    // blanking. On failure whatever is already on screen is left alone.
    const refreshSilently = async () => {
        if (refreshInFlight || !lastCoords || currentState !== 'none') return;
        const target = lastCoords;
        refreshInFlight = true;
        const aqPromise = fetchAirQualityData(target.lat, target.lon);
        try {
            const response = await fetch(forecastUrl(target.lat, target.lon));
            if (!response.ok) throw new Error('Failed to refresh weather data.');
            const data = alignPrecipitation(await response.json());
            if (lastCoords !== target) return;   // a newer location won the race
            // Same location: keep any already-cached ensemble rather than
            // discarding it (it is heavy and does not need a 10-minute refresh)
            lastRender = { data, meta: target.meta, airQuality: null, ensemble: lastRender ? lastRender.ensemble : null };
            lastFetchTime = Date.now();
            renderWeather(data, target.meta);
            refreshDetail(); // no-op unless a popup is open; clamps indices to the fresh data

            aqPromise.then((airQuality) => {
                if (lastCoords !== target) return;
                lastRender.airQuality = airQuality;
                refreshDetail();   // fills the AQ/pollen sections if a popup is open
            });
        } catch (err) {
            console.error('Background weather refresh failed:', err);
        } finally {
            refreshInFlight = false;
        }
    };

    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') { stopClock(); return; }
        tickClock();
        startClock();
        if (Date.now() - lastFetchTime > REFRESH_AFTER_MS) refreshSilently();
    });

    /* =====================================================================
       Detail data helpers (pure, no DOM) — power the hour/day detail popups
       ===================================================================== */
    const hourIndicesForDay = (dayIndex) => {
        if (!lastRender) return [];
        const { hourly, daily } = lastRender.data;
        if (!hourly || !hourly.time || !daily || !daily.time || !daily.time[dayIndex]) return [];
        const datePrefix = daily.time[dayIndex];
        const indices = [];
        for (let i = 0; i < hourly.time.length; i++) {
            if (hourly.time[i].slice(0, 10) === datePrefix) indices.push(i);
        }
        return indices;
    };

    const dayIndexForHour = (hourIndex) => {
        if (!lastRender) return -1;
        const { hourly, daily } = lastRender.data;
        if (!hourly || !hourly.time || !hourly.time[hourIndex] || !daily || !daily.time) return -1;
        const datePrefix = hourly.time[hourIndex].slice(0, 10);
        return daily.time.indexOf(datePrefix);
    };

    const aqAt = (hourIndex) => {
        if (!lastRender || !lastRender.airQuality || !lastRender.data.hourly) return null;
        const targetTime = lastRender.data.hourly.time[hourIndex];
        if (!targetTime) return null;
        const aq = lastRender.airQuality.hourly;
        if (!aq || !aq.time) return null;
        const i = aq.time.indexOf(targetTime);
        if (i === -1) return null;
        const result = {};
        for (const key of Object.keys(aq)) {
            if (key === 'time') continue;
            result[key] = aq[key][i];
        }
        return result;
    };

    /* =====================================================================
       Detail chart — dependency-free inline SVG with tabs, shared by the
       hour and day popups. Colours must read on every SKIES scene
       (dark navy through grey), so every series is white / --accent / warm
       amber AND carries its own dash pattern plus a legend label.
       ===================================================================== */
    const CHART_INK = {
        grid:  'rgba(255, 255, 255, 0.13)',
        axis:  '#e6ecf4',
        mark:  'rgba(255, 255, 255, 0.55)',
    };

    // --accent is a static token; resolve it once so SVG presentation
    // attributes (which don't accept var()) get a real colour.
    let chartPaletteCache = null;
    const chartPalette = () => {
        if (!chartPaletteCache) {
            const accent = getComputedStyle(root).getPropertyValue('--accent').trim();
            chartPaletteCache = { main: '#ffffff', alt: accent || '#b0d0ff', warm: '#ffc531' };
        }
        return chartPaletteCache;
    };

    const KMH = ` ${TXT.kmh}`;

    // axis options: min/max pin a bound, minSpan
    // forces a minimum visible range, pad adds headroom to auto bounds.
    const CHART_TABS = [
        {
            id: 'temperature', label: TXT.chartTabs.temperature,
            curve: true,   // drawn by "Day curve"; the series below are what a touched hour tells
            series: [
                { key: 'temperature_2m', color: 'main', unit: '°', label: TXT.chartSeries.temp },
                { key: 'apparent_temperature', color: 'alt', unit: '°', label: TXT.chartSeries.feelsLike },
                { key: 'precipitation_probability', color: 'alt', unit: '%', label: TXT.chartSeries.precipChance },
            ],
        },
        {
            id: 'precipitation', label: TXT.chartTabs.precipitation,
            left: { unit: ' mm', min: 0, minSpan: 1, pad: 0.12 },
            right: { unit: '%', min: 0, max: 100 },
            series: [
                { key: 'precipitation', type: 'bars', color: 'alt', unit: ' mm', decimals: 1, label: TXT.chartSeries.precipAmount },
                { key: 'precipitation_probability', type: 'line', color: 'warm', axis: 'right', unit: '%', label: TXT.chartSeries.precipChance },
            ],
        },
        {
            id: 'wind', label: TXT.chartTabs.wind,
            left: { unit: KMH, min: 0, minSpan: 10, pad: 0.12 },
            series: [
                { key: 'wind_speed_10m', type: 'line', color: 'main', unit: KMH, label: TXT.chartSeries.wind },
                { key: 'wind_gusts_10m', type: 'line', dash: '6 4', color: 'alt', unit: KMH, label: TXT.chartSeries.gusts },
            ],
        },
    ];

    /* ---------- smooth curves ----------
       Monotone cubic interpolation (Fritsch–Carlson) over evenly spaced
       points: smooth like a spline, but never overshoots between two hours,
       so a curve can't dip below a flat 0 or bulge past the real peak.
       `ys` are pixel y values (null = gap); every run between gaps is its
       own curve. */
    const monotoneSlopes = (ys) => {
        const ms = ys.map(() => 0);
        let start = 0;
        while (start < ys.length) {
            if (ys[start] == null) { start++; continue; }
            let end = start;
            while (end + 1 < ys.length && ys[end + 1] != null) end++;
            // Slopes per index step within this run
            const d = [];
            for (let k = start; k < end; k++) d.push(ys[k + 1] - ys[k]);
            for (let k = start; k <= end; k++) {
                const before = d[k - start - 1], after = d[k - start];
                if (before == null) ms[k] = after == null ? 0 : after;
                else if (after == null) ms[k] = before;
                else ms[k] = before * after <= 0 ? 0 : (before + after) / 2;
            }
            // Clamp tangents so the curve stays monotone between points
            d.forEach((dk, j) => {
                const k = start + j;
                if (dk === 0) { ms[k] = 0; ms[k + 1] = 0; return; }
                const a = ms[k] / dk, b = ms[k + 1] / dk, s = a * a + b * b;
                if (s > 9) { const t = 3 / Math.sqrt(s); ms[k] = t * a * dk; ms[k + 1] = t * b * dk; }
            });
            start = end + 1;
        }
        return ms;
    };

    const smoothPath = (ys, ms, xAt, step) => {
        let d = '';
        for (let p = 0; p < ys.length; p++) {
            if (ys[p] == null) continue;
            if (p === 0 || ys[p - 1] == null) { d += `M${xAt(p).toFixed(1)} ${ys[p].toFixed(1)} `; continue; }
            const c1x = xAt(p - 1) + step / 3, c1y = ys[p - 1] + ms[p - 1] / 3;
            const c2x = xAt(p) - step / 3, c2y = ys[p] - ms[p] / 3;
            d += `C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${xAt(p).toFixed(1)} ${ys[p].toFixed(1)} `;
        }
        return d.trim();
    };

    // The same curve evaluated at a fractional index f (for the cursor dot)
    const curveYAt = (ys, ms, f) => {
        const k = Math.floor(f), t = f - k;
        if (ys[k] == null) return null;
        if (t === 0 || ys[k + 1] == null) return t === 0 ? ys[k] : null;
        const t2 = t * t, t3 = t2 * t;
        return (2 * t3 - 3 * t2 + 1) * ys[k] + (t3 - 2 * t2 + t) * ms[k]
            + (-2 * t3 + 3 * t2) * ys[k + 1] + (t3 - t2) * ms[k + 1];
    };

    /* ---------- scale helpers ---------- */
    const niceNum = (range, round) => {
        if (!(range > 0)) return 1;
        const exp = Math.floor(Math.log10(range));
        const frac = range / Math.pow(10, exp);
        const nf = round
            ? (frac < 1.5 ? 1 : frac < 3 ? 2 : frac < 7 ? 5 : 10)
            : (frac <= 1 ? 1 : frac <= 2 ? 2 : frac <= 5 ? 5 : 10);
        return nf * Math.pow(10, exp);
    };

    // Round a raw [lo, hi] out to human-friendly tick boundaries.
    const niceTicks = (lo, hi, count) => {
        const step = niceNum(niceNum(hi - lo, false) / Math.max(1, count - 1), true);
        const min = Math.floor(lo / step) * step;
        const max = Math.ceil(hi / step) * step;
        const ticks = [];
        // Re-round each tick: repeated addition of a fractional step drifts
        for (let k = 0; min + k * step <= max + step * 0.001; k++) {
            ticks.push(Number((min + k * step).toFixed(6)));
        }
        return { min, max, step, ticks, decimals: step < 1 ? Math.min(2, Math.ceil(-Math.log10(step))) : 0 };
    };

    const computeAxis = (values, opt) => {
        const o = opt || {};
        const nums = values.filter((v) => v != null && isFinite(v));
        if (!nums.length) return null;
        let lo = o.min != null ? o.min : Math.min.apply(null, nums);
        let hi = o.max != null ? o.max : Math.max.apply(null, nums);
        if (hi < lo) hi = lo;

        const pad = (o.pad || 0) * Math.max(1, hi - lo);
        if (o.min == null) lo -= pad;
        if (o.max == null) hi += pad;

        if (o.minSpan != null && hi - lo < o.minSpan) {
            if (o.min != null) {
                hi = lo + o.minSpan;
            } else if (o.max != null) {
                lo = hi - o.minSpan;
            } else {
                const mid = (hi + lo) / 2;
                lo = mid - o.minSpan / 2;
                hi = mid + o.minSpan / 2;
            }
        }
        if (hi - lo < 1e-9) hi = lo + 1;
        return niceTicks(lo, hi, 5);
    };

    const fmtNum = (v, decimals) => Number(v).toFixed(decimals != null ? decimals : 0);
    const fmtSeriesValue = (v, s) => (v == null ? '—' : fmtNum(v, s.decimals) + (s.unit || ''));

    /* ---------- tooltip ---------- */
    const tipRowHtml = (colour, label, value) => `<div class="chart-tt-row">
            <span class="chart-tt-swatch" style="background: ${colour};"></span>
            <span>${label} ${value}</span>
        </div>`;

    // Beside x, on the side where it fits in the plot
    const placeTip = (tip, x, w) => {
        tip.classList.add('is-visible');
        const tw = tip.offsetWidth;
        let left = x + 14;
        if (left + tw > w - 4) left = x - 14 - tw;
        tip.style.left = `${Math.max(4, Math.min(w - tw - 4, left))}px`;
    };

    /* ---------- the component ---------- */
    let chartUid = 0;
    const chartMounts = new Set();
    let lastChartTabId = null;   // keep the chosen metric while stepping hours/days

    const destroyChartMounts = () => {
        chartMounts.forEach((m) => m.destroy());
        chartMounts.clear();
    };

    const mountChartTabs = (containerEl, options) => {
        if (!containerEl) return null;
        const opts = options || {};
        const tabs = opts.tabs || CHART_TABS;
        const indices = (opts.indices || []).filter((i) => Number.isInteger(i));
        const highlightIndex = opts.highlightIndex != null ? opts.highlightIndex : null;
        const uid = `chart-${++chartUid}`;
        const panelId = `${uid}-panel`;

        let activeIndex = Math.max(0, tabs.findIndex((t) => t.id === lastChartTabId));
        let rafId = null;
        let destroyed = false;

        containerEl.innerHTML = `
            <div class="chart-wrap">
                <div class="chart-tabs" role="tablist" aria-label="${TXT.chartTabsLabel}">
                    ${tabs.map((t, k) => `
                        <button type="button" class="chart-tab" role="tab" id="${uid}-tab-${k}"
                            aria-controls="${panelId}" aria-selected="${k === activeIndex}"
                            tabindex="${k === activeIndex ? '0' : '-1'}">${t.label}</button>
                    `).join('')}
                </div>
                <div class="chart-panel" id="${panelId}" role="tabpanel"
                    aria-labelledby="${uid}-tab-${activeIndex}" tabindex="0">
                    <div class="chart-plot"></div>
                    <div class="chart-legend"></div>
                </div>
            </div>
        `;

        const tabsEl = containerEl.querySelector('.chart-tabs');
        const tabEls = Array.from(tabsEl.children);
        const panelEl = containerEl.querySelector('.chart-panel');
        const plotEl = containerEl.querySelector('.chart-plot');
        const legendEl = containerEl.querySelector('.chart-legend');

        // Swatch that mirrors the series' own stroke style, so the legend
        // identifies each line without relying on colour alone.
        const legendSwatch = (s, colour) => s.type === 'bars'
            ? `<svg width="18" height="10" aria-hidden="true"><rect x="1" y="2" width="16" height="7" rx="1.5"
                   fill="${colour}" fill-opacity="0.85"
                   stroke="${colour}" stroke-width="1"></rect></svg>`
            : `<svg width="18" height="10" aria-hidden="true"><line x1="1" y1="5" x2="17" y2="5"
                   stroke="${colour}" stroke-width="2.2" stroke-linecap="round"
                   ${s.dash ? `stroke-dasharray="${s.dash}"` : ''}></line></svg>`;

        const showEmpty = () => {
            plotEl.innerHTML = `<div class="chart-empty t-cap">${TXT.chartNoData}</div>`;
            legendEl.innerHTML = '';
        };

        // Temperature: the day curve; a touched hour shows its numbers
        const drawCurveTab = (tab, palette, w, h) => {
            const hours = indices.map(curveHour).filter(Boolean);
            if (hours.length < 2) { showEmpty(); return; }
            const { hourly } = lastRender.data;
            const curve = curveSvg(hours, w, h);
            const temps = hours.map((q) => q.t);
            const s = tab.series[0];
            const ariaLabel = TXT.chartAria(tab.label, s.label, degText(Math.min(...temps)), degText(Math.max(...temps)),
                formatHour(hourly.time[hours[0].i]), formatHour(hourly.time[hours[hours.length - 1].i]));
            plotEl.innerHTML = `<svg class="chart-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${ariaLabel}">${curve.svg}</svg><div class="chart-tooltip" role="presentation"></div>`;
            legendEl.innerHTML = '';

            const svg = plotEl.querySelector('.chart-svg');
            const tip = plotEl.querySelector('.chart-tooltip');
            const home = hours.findIndex((q) => q.i === highlightIndex);   // the hour this popup is about
            let pressing = false;
            const rest = () => {
                pressing = false;
                pickOnCurve(svg, curve, home === -1 ? null : home);
                tip.classList.remove('is-visible');
            };
            const show = (clientX) => {
                const k = curve.hourAt(clientX - svg.getBoundingClientRect().left);
                const { i } = hours[k];
                pickOnCurve(svg, curve, k);
                tip.innerHTML = `<div class="chart-tt-time">${formatHour(hourly.time[i])}</div>`
                    + tab.series.filter((x) => hourlyValue(x.key, i) != null).map((x) => tipRowHtml(palette[x.color], x.label, fmtSeriesValue(hourlyValue(x.key, i), x))).join('');
                placeTip(tip, curve.xAt(k), w);
            };
            rest();
            svg.addEventListener('pointerdown', (e) => { pressing = true; show(e.clientX); });
            svg.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || pressing) show(e.clientX); });
            svg.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') rest(); });
            svg.addEventListener('pointercancel', rest);
            svg.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') rest(); });
        };

        const draw = () => {
            if (destroyed) return;
            const hourly = lastRender && lastRender.data ? lastRender.data.hourly : null;
            const n = indices.length;
            if (!hourly || !hourly.time || n === 0) { showEmpty(); return; }

            const w = plotEl.clientWidth;
            const h = plotEl.clientHeight || 190;
            if (!w || w < 80) return;   // not laid out yet; the observer will call back

            const tab = tabs[activeIndex];
            const palette = chartPalette();
            if (tab.curve) { drawCurveTab(tab, palette, w, h); return; }
            const valuesFor = (key) => {
                const arr = hourly[key];
                if (!arr) return null;
                const out = indices.map((i) => (arr[i] != null && isFinite(arr[i]) ? arr[i] : null));
                return out.some((v) => v != null) ? out : null;
            };

            // Only series that actually carry data in this window are drawn
            const visible = [];
            tab.series.forEach((s) => {
                const vals = valuesFor(s.key);
                if (vals) visible.push({ s, vals, colour: palette[s.color] || palette.main });
            });
            if (!visible.length) { showEmpty(); return; }

            const leftVals = [];
            const rightVals = [];
            visible.forEach((v) => {
                const bucket = v.s.axis === 'right' ? rightVals : leftVals;
                v.vals.forEach((x) => bucket.push(x));
            });

            // A tab whose left series are all missing still needs gridlines —
            // borrow the right scale rather than inventing a meaningless 0..1.
            const axisLeftOwn = leftVals.length ? computeAxis(leftVals, tab.left) : null;
            const axisR = rightVals.length ? computeAxis(rightVals, tab.right) : null;
            const axisL = axisLeftOwn || axisR || niceTicks(0, 1, 5);
            visible.forEach((v) => { v.axis = (v.s.axis === 'right' && axisR) ? axisR : axisL; });

            const padL = 38;
            const padR = axisR ? 42 : 14;
            const padT = 12;
            const padB = 26;
            const plotW = w - padL - padR;
            const plotH = h - padT - padB;
            if (plotW < 40 || plotH < 40) { showEmpty(); return; }

            const baseY = padT + plotH;
            const step = n > 1 ? plotW / (n - 1) : plotW;
            const xAt = (p) => (n > 1 ? padL + (p / (n - 1)) * plotW : padL + plotW / 2);
            const yOn = (axis, v) => {
                const t = (v - axis.min) / (axis.max - axis.min || 1);
                return Math.max(padT, Math.min(baseY, padT + (1 - t) * plotH));
            };

            const parts = [];

            // Night behind the plot, with soft edges like the day curve
            const nightHours = indices.map((i) => ({ night: hourlyValue('is_day', i) === 0 ? 1 : 0 }));
            parts.push(`<g transform="translate(${padL} 0)">${nightSvg(nightLevels(nightHours), (p) => xAt(p) - padL, plotW, padT, plotH)}</g>`);

            // Gridlines + left axis labels
            axisL.ticks.forEach((t) => {
                if (t < axisL.min - 1e-9 || t > axisL.max + 1e-9) return;
                const y = yOn(axisL, t);
                parts.push(`<line x1="${padL}" y1="${y.toFixed(1)}" x2="${(padL + plotW).toFixed(1)}" y2="${y.toFixed(1)}" stroke="${CHART_INK.grid}" stroke-width="1"></line>`);
                if (axisLeftOwn) {
                    parts.push(`<text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="12" fill="${CHART_INK.axis}">${fmtNum(t, axisL.decimals)}</text>`);
                }
            });
            if (axisR) {
                axisR.ticks.forEach((t) => {
                    if (t < axisR.min - 1e-9 || t > axisR.max + 1e-9) return;
                    const y = yOn(axisR, t);
                    parts.push(`<text x="${(padL + plotW + 6).toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="start" font-size="12" fill="${CHART_INK.axis}">${fmtNum(t, axisR.decimals)}</text>`);
                });
            }

            // X labels: every 3 h on short windows, one per day on long ones
            const spansDays = hourly.time[indices[0]].slice(0, 10) !== hourly.time[indices[n - 1]].slice(0, 10);
            let labelPos = [];
            if (n <= 26) {
                for (let p = 0; p < n; p++) {
                    if (parseInt(hourly.time[indices[p]].slice(11, 13), 10) % 3 === 0) labelPos.push(p);
                }
            } else {
                let seen = null;
                for (let p = 0; p < n; p++) {
                    const d = hourly.time[indices[p]].slice(0, 10);
                    if (d !== seen) { labelPos.push(p); seen = d; }
                }
            }
            // Thin out if the labels would collide
            if (labelPos.length > 1 && plotW / labelPos.length < 42) {
                labelPos = labelPos.filter((_, k) => k % 2 === 0);
            }
            labelPos.forEach((p) => {
                const iso = hourly.time[indices[p]];
                const text = n <= 26 ? formatHour(iso) : getDayName(iso.slice(0, 10), -1);
                const x = Math.max(padL + 8, Math.min(padL + plotW - 8, xAt(p)));
                parts.push(`<text x="${x.toFixed(1)}" y="${(baseY + 15).toFixed(1)}" text-anchor="middle" font-size="12" fill="${CHART_INK.axis}">${text}</text>`);
            });

            // Series — lines are smooth monotone curves (no overshoot past the
            // data); nulls break the curve instead of plotting as zero.
            visible.forEach((v) => {
                const { s, vals, axis, colour } = v;
                v.ys = vals.map((val) => (val == null ? null : yOn(axis, val)));
                if (s.type === 'bars') {
                    const zeroY = yOn(axis, Math.max(axis.min, Math.min(0, axis.max)));
                    const bw = Math.max(2, Math.min(step * 0.62, 26));
                    for (let p = 0; p < n; p++) {
                        if (vals[p] == null) continue;
                        const top = Math.min(v.ys[p], zeroY);
                        const hgt = Math.abs(zeroY - v.ys[p]);
                        if (hgt < 0.4) continue;
                        parts.push(`<rect x="${(xAt(p) - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${hgt.toFixed(1)}" rx="${Math.min(4, bw / 2, hgt / 2).toFixed(1)}" fill="${colour}" fill-opacity="0.72"></rect>`);
                    }
                } else {
                    v.ms = monotoneSlopes(v.ys);
                    const d = smoothPath(v.ys, v.ms, xAt, step);
                    if (d) parts.push(`<path d="${d}" fill="none" stroke="${colour}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"${s.dash ? ` stroke-dasharray="${s.dash}"` : ''}></path>`);
                }
                // Points with no drawable neighbour would otherwise vanish
                for (let p = 0; p < n; p++) {
                    if (vals[p] == null) continue;
                    const lonely = (p === 0 || vals[p - 1] == null) && (p === n - 1 || vals[p + 1] == null);
                    if (lonely && s.type !== 'bars') {
                        parts.push(`<circle cx="${xAt(p).toFixed(1)}" cy="${yOn(axis, vals[p]).toFixed(1)}" r="2.2" fill="${colour}"></circle>`);
                    }
                }
            });

            // Highlighted hour
            const hp = highlightIndex != null ? indices.indexOf(highlightIndex) : -1;
            if (hp !== -1) {
                const x = xAt(hp);
                parts.push(`<line x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${baseY.toFixed(1)}" stroke="${CHART_INK.mark}" stroke-width="1.5" stroke-dasharray="3 3"></line>`);
                visible.forEach((v) => {
                    if (v.vals[hp] == null) return;
                    parts.push(`<circle cx="${x.toFixed(1)}" cy="${yOn(v.axis, v.vals[hp]).toFixed(1)}" r="3.4" fill="${v.colour}" stroke="rgba(0,0,0,0.35)" stroke-width="1"></circle>`);
                });
            }

            // Cursor layer, positioned by the pointer handlers below
            const cursorDots = visible.map((v) => `<circle r="3.6" fill="${v.colour}" stroke="rgba(0,0,0,0.35)" stroke-width="1" cx="0" cy="0"></circle>`).join('');
            parts.push(`<g class="chart-cursor" style="display: none;" pointer-events="none">
                <line class="chart-cursor-line" x1="0" y1="${padT}" x2="0" y2="${baseY.toFixed(1)}" stroke="#fff" stroke-opacity="0.7" stroke-width="1"></line>
                ${cursorDots}
            </g>`);

            const main = visible[0];
            const mainNums = main.vals.filter((v) => v != null);
            const ariaLabel = TXT.chartAria(tab.label, main.s.label,
                fmtSeriesValue(Math.min.apply(null, mainNums), main.s), fmtSeriesValue(Math.max.apply(null, mainNums), main.s),
                formatHour(hourly.time[indices[0]]), formatHour(hourly.time[indices[n - 1]]));

            plotEl.innerHTML = `<svg class="chart-svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${ariaLabel}">${parts.join('')}</svg><div class="chart-tooltip" role="presentation"></div>`;

            legendEl.innerHTML = visible.map((v) => `
                <span class="chart-legend-item">${legendSwatch(v.s, v.colour)}<span class="t-cap">${v.s.label}</span></span>
            `).join('');

            /* ---------- crosshair + tooltip ---------- */
            const svg = plotEl.querySelector('.chart-svg');
            const tip = plotEl.querySelector('.chart-tooltip');
            const cursor = svg.querySelector('.chart-cursor');
            const cursorLine = cursor.querySelector('.chart-cursor-line');
            const dotEls = Array.from(cursor.querySelectorAll('circle'));
            let pressing = false;

            const hideCursor = () => {
                pressing = false;
                cursor.style.display = 'none';
                tip.classList.remove('is-visible');
            };

            // The cursor glides with the pointer: line dots ride the curve at
            // the exact x; the tooltip (and bar dots) show the nearest hour.
            const moveCursor = (clientX) => {
                const box = svg.getBoundingClientRect();
                if (!box.width) return;
                const px = (clientX - box.left) * (w / box.width);
                const f = n > 1 ? Math.max(0, Math.min(n - 1, (px - padL) / step)) : 0;
                const p = Math.round(f);
                const x = n > 1 ? padL + f * step : xAt(0);

                cursor.style.display = '';
                cursorLine.setAttribute('x1', x.toFixed(1));
                cursorLine.setAttribute('x2', x.toFixed(1));
                visible.forEach((v, k) => {
                    const dot = dotEls[k];
                    if (!dot) return;
                    const onCurve = v.ms ? curveYAt(v.ys, v.ms, f) : null;
                    const y = onCurve != null ? onCurve : v.ys[p];
                    if (y == null) { dot.setAttribute('r', '0'); return; }
                    dot.setAttribute('r', '3.6');
                    dot.setAttribute('cx', (onCurve != null ? x : xAt(p)).toFixed(1));
                    dot.setAttribute('cy', y.toFixed(1));
                });

                const iso = hourly.time[indices[p]];
                const when = spansDays ? `${getDayName(iso.slice(0, 10), -1)} ${formatHour(iso)}` : formatHour(iso);
                tip.innerHTML = `<div class="chart-tt-time">${when}</div>`
                    + visible.map((v) => tipRowHtml(v.colour, v.s.label, fmtSeriesValue(v.vals[p], v.s))).join('');
                placeTip(tip, x, w);
            };

            svg.addEventListener('pointerdown', (e) => {
                if (e.pointerType !== 'mouse') pressing = true;
                moveCursor(e.clientX);
            });
            svg.addEventListener('pointermove', (e) => {
                if (e.pointerType !== 'mouse' && !pressing) return;
                moveCursor(e.clientX);
            });
            svg.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') hideCursor(); });
            svg.addEventListener('pointercancel', hideCursor);
            svg.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hideCursor(); });
        };

        const scheduleDraw = () => {
            if (destroyed || rafId !== null) return;
            rafId = requestAnimationFrame(() => { rafId = null; slideTo(tabsEl, tabEls[activeIndex], false); draw(); });
        };

        const selectTab = (k, focus) => {
            activeIndex = k;
            lastChartTabId = tabs[k].id;
            tabEls.forEach((el, j) => {
                el.setAttribute('aria-selected', String(j === k));
                el.tabIndex = j === k ? 0 : -1;
            });
            panelEl.setAttribute('aria-labelledby', `${uid}-tab-${k}`);
            if (focus) tabEls[k].focus();
            slideTo(tabsEl, tabEls[k]);
            draw();
        };

        tabEls.forEach((el, k) => {
            el.addEventListener('click', () => selectTab(k, false));
            el.addEventListener('keydown', (e) => {
                if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
                // The popup also steps hours/days on arrows — this wins while
                // a tab has focus
                e.preventDefault();
                e.stopPropagation();
                selectTab((k + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length, true);
            });
        });

        const observer = new ResizeObserver(scheduleDraw);
        observer.observe(plotEl);
        draw();

        const handle = {
            // The first mount happens while the dialog is still display:none,
            // so the popup asks for a redraw once it is on screen.
            redraw: scheduleDraw,
            destroy() {
                if (destroyed) return;
                destroyed = true;
                if (rafId !== null) cancelAnimationFrame(rafId);
                observer.disconnect();
                containerEl.innerHTML = '';   // drops every listener with the nodes
                chartMounts.delete(handle);
            },
        };
        chartMounts.add(handle);
        return handle;
    };

    /* =====================================================================
       Day curve — icon, temperature and chance of rain of every hour under
       one another, with the night behind them. The main chart on a computer
       and the "Temperature" tab of the popups.
       ===================================================================== */
    const NIGHT_FADE = 12;         // px of soft edge outside the night band, on every side
    const CURVE_FOOT = 28;         // room for the hours below
    const CURVE_TOP = 62;          // room for the icons and the highest number
    const MARK_OPACITY = 0.12;     // the pale sun and moon behind the curve
    const MORPH_MS = 420;          // one day's curve turns into another's

    let curveUid = 0;
    const px = (n) => n.toFixed(1);

    // 0 by day, 1 at night, with about an hour of dusk and dawn on both sides
    const nightLevels = (hours) => hours.map((_, k) => [1, 2, 1].reduce((sum, weight, i) =>
        sum + weight * hours[Math.max(0, Math.min(hours.length - 1, k + i - 1))].night, 0) / 4);

    // The solid part is the box x 0..w, y..y+h — the same box the selector stands in
    const nightSvg = (levels, xAt, w, y, h) => {
        if (!levels.some((o) => o > 0)) return '';
        const id = `night-${++curveUid}`, F = NIGHT_FADE, W = w + 2 * F, H = h + 2 * F;
        const box = `x="${-F}" y="${y - F}" width="${W}" height="${H}"`;
        const ramp = [[0, 0], [0.2, 0.1], [0.4, 0.35], [0.6, 0.65], [0.8, 0.9], [1, 1]];
        const softEdge = (name, length, direction) => {
            const stops = ramp.flatMap(([p, o]) => [[p * F / length, o], [1 - p * F / length, o]]).sort((a, b) => a[0] - b[0])
                .map(([p, o]) => `<stop offset="${p.toFixed(4)}" stop-color="#fff" stop-opacity="${o}"/>`).join('');
            return `<linearGradient id="${id}${name}" ${direction}>${stops}</linearGradient>
                <mask id="${id}m${name}" maskUnits="userSpaceOnUse" ${box}><rect ${box} fill="url(#${id}${name})"/></mask>`;
        };
        const stops = levels.map((o, k) => `<stop offset="${(xAt(k) / w).toFixed(4)}" stop-color="#000" stop-opacity="${o.toFixed(3)}"/>`).join('');
        return `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" x2="${w}" y1="0" y2="0">${stops}</linearGradient>
            ${softEdge('v', H, 'x2="0" y2="1"')}${softEdge('h', W, '')}</defs>
            <g mask="url(#${id}mh)"><g mask="url(#${id}mv)"><rect class="chart-night" ${box} fill="url(#${id})"/></g></g>`;
    };

    // A very pale sun over the longest day, a moon and stars over the longest
    // night, in the free space above or below the curve; nothing if it is too small
    const skyMarksSvg = (hours, levels, xAt, yAt, top, bottom, seen) => {
        const n = hours.length;
        const runs = [];
        hours.forEach((q, k) => {
            const last = runs[runs.length - 1];
            if (last && last.day === q.day) last.to = k; else runs.push({ day: q.day, from: k, to: k });
        });

        const placeFor = (day) => {
            const run = runs.filter((r) => r.day === day).sort((a, b) => (b.to - b.from) - (a.to - a.from))[0];
            if (!run || run.to - run.from < 3) return null;
            let best = null;
            for (let k = run.from + 1; k < run.to; k++) {
                const near = [-2, -1, 0, 1, 2].map((i) => yAt(hours[Math.max(0, Math.min(n - 1, k + i))].t));
                const middle = Math.abs(k - (run.from + run.to) / 2);
                [[top, Math.min(...near) - 30], [Math.max(...near) + 8, bottom]].forEach(([y0, y1]) => {
                    const size = Math.min(76, y1 - y0, (xAt(run.to) - xAt(run.from)) * 0.9);
                    const value = size - middle * 5;
                    if (size >= 26 && (!best || value > best.value)) best = { value, r: size / 2, x: xAt(k), y: (y0 + y1) / 2 };
                });
            }
            if (best) best.x = Math.max(best.r, Math.min(xAt(n - 1) - best.r, best.x));
            return best;
        };
        const mark = (place, body) => (place
            ? `<g transform="translate(${px(place.x)} ${px(place.y)})" fill="none" stroke="#fff" stroke-width="1.5"
                stroke-linecap="round" stroke-linejoin="round" opacity="${(MARK_OPACITY * seen).toFixed(3)}">${body(place.r)}</g>`
            : '');

        const sun = mark(placeFor(true), (r) => `<circle r="${px(r * 0.48)}"/>${Array.from({ length: 8 }, (_, i) => {
            const c = Math.cos(i * Math.PI / 4), s = Math.sin(i * Math.PI / 4);
            return `<path d="M${px(c * r * 0.7)} ${px(s * r * 0.7)}L${px(c * r * 0.97)} ${px(s * r * 0.97)}"/>`;
        }).join('')}`);
        const moonAt = placeFor(false);
        const moon = mark(moonAt, (r) => `<path d="M${px(r * 0.18)} ${px(-r * 0.8)}A${px(r * 0.82)} ${px(r * 0.82)} 0 1 0 ${px(r * 0.8)} ${px(r * 0.22)}A${px(r * 0.64)} ${px(r * 0.64)} 0 0 1 ${px(r * 0.18)} ${px(-r * 0.8)}Z" fill="#fff" fill-opacity="0.5"/>`);

        // The same "random" places every time, so that a redraw doesn't move them
        const noise = (k) => { const v = Math.sin(k * 91.7) * 4375.5; return v - Math.floor(v); };
        const step = n > 1 ? xAt(1) - xAt(0) : 0;
        let stars = '';
        hours.forEach((q, k) => [0, 1, 2].forEach((i) => {
            const seed = k * 3 + i + 1;
            const x = xAt(k) + (noise(seed) - 0.5) * step, y = top + noise(seed + 80) * (bottom - top), line = yAt(q.t);
            const onMoon = moonAt && Math.hypot(x - moonAt.x, y - moonAt.y) < 44;
            const onCurve = y > line - 34 && y < line + 8;
            if (levels[k] < 0.6 || onMoon || onCurve) return;
            const opacity = (0.16 + noise(seed + 300) * 0.26) * levels[k] * seen;
            stars += `<circle cx="${px(x)}" cy="${px(y)}" r="${(0.7 + noise(seed + 200) * 0.7).toFixed(2)}" fill="#fff" opacity="${opacity.toFixed(2)}"/>`;
        }));
        return stars + sun + moon;
    };

    // One hour for the curve; null when the temperature is unknown
    const curveHour = (i) => {
        const t = hourlyValue('temperature_2m', i);
        if (t == null) return null;
        const day = hourlyValue('is_day', i) !== 0;
        return { i, t, label: t, day, night: day ? 0 : 1, p: hourlyValue('precipitation_probability', i) || 0, code: hourlyValue('weather_code', i) };
    };

    // hours: what curveHour gives; seen (0..1): how far the marks have appeared.
    // Returns the drawing and the places a selector needs.
    const curveSvg = (hours, w, h, { live = false, seen = 1 } = {}) => {
        const n = hours.length;
        const step = w / n > 37 ? 1 : w / n > 23 ? 2 : 3;
        const margin = Math.max(0, 15 - w / (2 * n));
        const half = (w - 2 * margin) / (2 * n);
        const xAt = (k) => margin + half + 2 * k * half;
        const temps = hours.map((q) => q.t);
        const lo = Math.min(...temps), hi = Math.max(...temps);
        const rainH = Math.min(48, h * 0.2) * Math.min(1, Math.max(...hours.map((q) => q.p)) / 40);
        const bottom = h - CURVE_FOOT - rainH - 12;
        const yAt = (t) => CURVE_TOP + (1 - (t - lo) / Math.max(1, hi - lo)) * Math.max(8, bottom - CURVE_TOP);
        const levels = nightLevels(hours);
        const ys = hours.map((q) => yAt(q.t));

        // A number stands off the curve at a right angle, so a steep line never runs through it
        const numberAt = (k) => {
            const before = k ? ys[k] - ys[k - 1] : 0, after = k < n - 1 ? ys[k + 1] - ys[k] : 0;
            const slope = !k ? after / (2 * half) : k === n - 1 ? before / (2 * half) : before * after < 0 ? 0 : (before + after) / (4 * half);
            const len = Math.hypot(1, slope);
            const wanted = xAt(k) + slope / len * 24;
            const x = Math.max(14, Math.min(w - 14, wanted));
            const y = ys[k] - 11 / len + (1 - 1 / len) * 5 - Math.abs(wanted - x) * Math.min(1.2, Math.abs(slope));
            return `x="${px(x)}" y="${px(y)}"`;
        };

        const rain = hours.map((q, k) => {
            if (q.p < PRECIP_NOTABLE_PCT) return '';
            const height = q.p / 100 * rainH;
            return `<rect x="${px(xAt(k) - half * 0.7)}" y="${px(h - CURVE_FOOT - height)}" width="${px(half * 1.4)}" height="${px(height)}" rx="3" fill="var(--ic-rain)"/>`;
        }).join('');
        const labels = hours.map((q, k) => {
            if (k % step) return '';
            const hour = live && k === 0 ? TXT.now : lastRender.data.hourly.time[q.i].slice(11, 13);
            return `<g transform="translate(${px(xAt(k) - 14)} 6)">${getIcon(q.code, q.day, 28)}</g>
                <text class="curve-temp" ${numberAt(k)} text-anchor="middle">${degText(q.label)}</text>
                <text class="curve-hour" x="${px(xAt(k))}" y="${h - 10}" text-anchor="middle">${hour}</text>`;
        }).join('');

        const svg = `${nightSvg(levels, xAt, w, 0, h)}
            ${skyMarksSvg(hours, levels, xAt, yAt, 40, h - CURVE_FOOT - rainH - 6, seen)}
            <rect class="curve-pick" x="${px(-half)}" width="${px(2 * half)}" height="${h}" rx="8"/>
            ${rain}
            <path d="${smoothPath(ys, monotoneSlopes(ys), xAt, 2 * half)}" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            ${labels}`;
        return { svg, xAt, hourAt: (x) => Math.max(0, Math.min(n - 1, Math.floor((x - margin) / (2 * half)))) };
    };

    // Moves the selector of a curve to hour k, or hides it (k = null)
    const pickOnCurve = (svgEl, curve, k) => {
        const box = svgEl && svgEl.querySelector('.curve-pick');
        if (!box) return;
        if (k == null) { box.style.opacity = '0'; return; }
        const hidden = box.style.opacity !== '1';
        if (hidden) box.style.transition = 'opacity 120ms ease';   // appears in place, slides only afterwards
        box.style.transform = `translateX(${px(curve.xAt(k))}px)`;
        box.style.opacity = '1';
        if (hidden) { void box.getBoundingClientRect(); box.style.transition = ''; }
    };

    /* ---------- the main chart (computer) ---------- */
    const dayCurve = { hours: [], shown: [], curve: null, picked: null, from: null, startedAt: 0, raf: 0 };

    const drawMainCurve = () => {
        const w = uiDayChart.clientWidth, h = uiDayChart.clientHeight;
        if (!w || !h || dayCurve.hours.length < 2) { uiDayChart.innerHTML = ''; dayCurve.curve = null; return; }
        let seen = 1;
        dayCurve.shown = dayCurve.hours;
        if (dayCurve.from) {
            const k = Math.min(1, (performance.now() - dayCurve.startedAt) / MORPH_MS);
            if (k < 1) {
                const e = easeOut(k);
                const between = (a, b) => a + (b - a) * e;
                dayCurve.shown = dayCurve.hours.map((q, i) => {
                    const old = dayCurve.from[i];
                    return { ...q, t: between(old.t, q.t), p: between(old.p, q.p), night: between(old.night, q.night) };
                });
                seen = k;
                cancelAnimationFrame(dayCurve.raf);
                dayCurve.raf = requestAnimationFrame(drawMainCurve);
            } else {
                dayCurve.from = null;
            }
        }
        dayCurve.curve = curveSvg(dayCurve.shown, w, h, { live: pickedDayIndex() === 0, seen });
        uiDayChart.innerHTML = `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${dayCurve.curve.svg}</svg>`;
        pickOnCurve(uiDayChart.firstElementChild, dayCurve.curve, dayCurve.picked);
    };

    // fresh = new data, no movement; otherwise the old day's curve turns into the new one
    const renderDayChart = (fresh) => {
        if (!lastRender) return;
        const d = pickedDayIndex();
        const hours = (d === 0 ? nextHours() : hourIndicesForDay(d)).map(curveHour).filter(Boolean);
        const old = dayCurve.shown;
        const canMorph = !fresh && !reducedMotion.matches && old.length > 1 && old.length === hours.length;
        dayCurve.from = canMorph ? old : null;
        dayCurve.startedAt = performance.now();
        dayCurve.hours = hours;
        dayCurve.picked = null;
        drawMainCurve();
        renderReadout();
    };

    const renderReadout = () => {
        if (!lastRender) return;
        const { hourly, daily } = lastRender.data;
        const d = pickedDayIndex();
        const q = dayCurve.picked != null ? dayCurve.hours[dayCurve.picked] : null;
        const item = (name, value) => `<span>${name} <b>${value}</b></span>`;
        let title, body;
        if (q) {
            const day = dayIndexForHour(q.i);
            const mm = hourlyValue('precipitation', q.i);
            const cm = hourlyValue('snowfall', q.i);
            const amount = cm > 0 ? `, ${fmtOr(cm, 1, ' cm')}` : mm > 0 ? `, ${fmtOr(mm, 1, ' mm')}` : '';
            const uv = hourlyValue('uv_index', q.i);
            title = `${getDayName(hourly.time[q.i].slice(0, 10), day)}, ${formatHour(hourly.time[q.i])}`;
            body = `<b>${degText(q.label)}</b><span>${getWeatherCondition(q.code)}</span>`
                + item(cm > 0 ? TXT.detail.snow : TXT.rain, `${Math.round(q.p)}%${amount}`)
                + item(TXT.wind, fmtOr(hourlyValue('wind_speed_10m', q.i), 0, ` ${TXT.kmh}`))
                + item(TXT.uv, uv == null ? DASH : uvTextHtml(uv));
        } else if (d === 0) {
            title = TXT.next24;
            body = `<span class="readout-note">${TXT.chartHint}</span>`;
        } else {
            title = `${getDayName(daily.time[d], d)}, ${formatMonthDay(daily.time[d])}`;
            body = `<span class="readout-note">${daySummary(d, aggregateDay(d))}</span>`;
        }
        uiReadout.innerHTML = `<h2>${title}</h2>${body}`;
        uiDayChart.setAttribute('aria-valuemax', String(Math.max(0, dayCurve.hours.length - 1)));
        uiDayChart.setAttribute('aria-valuenow', String(dayCurve.picked || 0));
        uiDayChart.setAttribute('aria-valuetext', uiReadout.textContent.replace(/\s+/g, ' ').trim());
    };

    const pickMainHour = (k) => {
        if (dayCurve.picked === k) return;
        dayCurve.picked = k;
        pickOnCurve(uiDayChart.firstElementChild, dayCurve.curve, k);
        renderReadout();
    };
    const mainHourAt = (e) => (dayCurve.curve ? dayCurve.curve.hourAt(e.clientX - uiDayChart.getBoundingClientRect().left) : null);

    // Mouse: the hour follows the pointer and a click opens it. Finger: a tap
    // chooses the hour, "Details" opens it. Keys: arrows choose, Enter opens.
    let mainPointer = 'mouse';
    uiDayChart.addEventListener('pointerdown', (e) => { mainPointer = e.pointerType; pickMainHour(mainHourAt(e)); });
    uiDayChart.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons) pickMainHour(mainHourAt(e)); });
    uiDayChart.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') pickMainHour(null); });
    uiDayChart.addEventListener('blur', () => { if (!detailOpen) pickMainHour(null); });
    uiDayChart.addEventListener('click', () => { if (mainPointer === 'mouse') openPicked(uiDayChart); });
    uiDayChart.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            const step = e.key === 'ArrowRight' ? 1 : -1;
            pickMainHour(dayCurve.picked == null ? 0 : Math.max(0, Math.min(dayCurve.hours.length - 1, dayCurve.picked + step)));
        } else if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openPicked(uiDayChart);
        }
    });

    const openPicked = (trigger) => {
        const q = dayCurve.picked != null ? dayCurve.hours[dayCurve.picked] : null;
        if (q) openDetail('hour', q.i, trigger); else openDetail('day', pickedDayIndex(), trigger);
    };
    // Pressing "Details" takes the focus from the chart; the chosen hour must survive that
    uiDetailsBtn.addEventListener('pointerdown', (e) => e.preventDefault());
    uiDetailsBtn.addEventListener('click', () => openPicked(uiDetailsBtn));

    // Sizes change: the window, a phone turned sideways, letters that arrive late
    new ResizeObserver(() => { if (lastRender) drawMainCurve(); }).observe(uiDayChart);
    new ResizeObserver(() => {
        if (!lastRender || currentState !== 'none') return;
        renderPickedHour(false);
        markForecastTab(false);
        markPickedDay(false);
        alignBars();
    }).observe(weatherCard);

    /* =====================================================================
       Detail popup content — thresholds and wording.
       Every descriptive word and cut-off lives here so it is easy to tune.
       ===================================================================== */

    // Ensemble spread (p90 − p10 of members' daily mean temperature, °C).
    // Sanity-checked live for Sofia: ~0.6–1.2° on days 0–3 (high), ~3.4–4.1°
    // on days 4–9 (medium, day 7 just tips into low), ~5.1–5.6° on days
    // 10–13 (low) — a believable near-monotonic widening with lead time.
    const ENSEMBLE_SPREAD_HIGH_C = 2;
    const ENSEMBLE_SPREAD_MEDIUM_C = 4;

    // [upper bound (exclusive), word] — the last entry is the catch-all
    // Words come from TXT.words so all copy stays in one place
    const W = TXT.words;
    const VISIBILITY_WORDS = [[1, W.visibility.veryPoor], [4, W.visibility.poor], [10, W.visibility.moderate], [Infinity, W.visibility.good]];  // km

    const WIND_WORDS = [[12, W.wind.light], [29, W.wind.moderate], [Infinity, W.wind.strong]];   // km/h

    const VISIBILITY_TILE_BELOW_KM = 4;   // hour popup shows visibility only below this

    // Approximate pollen scale (grains/m³). Open-Meteo publishes no official
    // band table for these, so these are widely-used rough thresholds —
    // indicative only, tune freely.
    const POLLEN_LEVELS = [[10, W.pollen.low], [50, W.pollen.moderate], [200, W.pollen.high], [Infinity, W.pollen.veryHigh]];
    const POLLEN_BAR_FULL = 200;      // grains/m³ that fills the level bar
    const POLLEN_NOTABLE_FROM = POLLEN_LEVELS[0][0];   // popups list only species above "Low"

    // European AQI bands and their official colours
    const AQI_BANDS = [
        { max: 20,       name: W.aqi.good,          color: '#50f0e6' },
        { max: 40,       name: W.aqi.fair,          color: '#50ccaa' },
        { max: 60,       name: W.aqi.moderate,      color: '#f0e641' },
        { max: 80,       name: W.aqi.poor,          color: '#ff5050' },
        { max: 100,      name: W.aqi.veryPoor,      color: '#960032' },
        { max: Infinity, name: W.aqi.extremelyPoor, color: '#7d2181' },
    ];
    const AQI_SCALE_MAX = 120;        // the open-ended top band is clipped here on the bar

    // Thunderstorm estimate. CAPE in J/kg (higher = more energy); lifted index
    // in °C (NEGATIVE = unstable). Steps map onto none / low / moderate / high.
    const THUNDER_CAPE_STEPS = [300, 1000, 2500];
    const THUNDER_LI_STEPS = [0, -2, -5];
    const THUNDER_LEVEL_NAMES = ['none', 'low', 'moderate', 'high'];

    /* ---------- small null-safe helpers ---------- */
    const DASH = '—';

    const wordFor = (table, v) => {
        for (let k = 0; k < table.length; k++) if (v < table[k][0]) return table[k][1];
        return table[table.length - 1][1];
    };

    // Any hourly value, or null when absent / non-finite
    const hourlyValue = (key, i) => {
        if (!lastRender) return null;
        const arr = lastRender.data.hourly[key];
        const v = arr ? arr[i] : null;
        return (v != null && isFinite(v)) ? v : null;
    };

    const fmtOr = (v, decimals, unit) => (v == null
        ? DASH
        : Number(v).toFixed(decimals != null ? decimals : 0) + (unit || ''));

    // Linear-interpolated percentile of an already-sorted array
    const quantile = (sorted, q) => {
        const pos = (sorted.length - 1) * q;
        const base = Math.floor(pos);
        const rest = pos - base;
        return sorted[base + 1] !== undefined ? sorted[base] + rest * (sorted[base + 1] - sorted[base]) : sorted[base];
    };

    // Per-member DAILY MEAN temperature (robust to a coarser ensemble time
    // step than the hourly one), then min/max/p10/median/p90/spread across
    // members. Matches by date prefix against the ensemble's own hourly.time
    // rather than assuming it shares indices with the main forecast.
    const ensembleStatsForDay = (dayIndex) => {
        if (!lastRender || !lastRender.ensemble) return null;
        const dateStr = lastRender.data.daily.time[dayIndex];
        if (!dateStr) return null;
        const ens = lastRender.ensemble.hourly;
        if (!ens || !ens.time) return null;

        const indices = [];
        for (let i = 0; i < ens.time.length; i++) if (ens.time[i].slice(0, 10) === dateStr) indices.push(i);
        if (!indices.length) return null;

        const memberKeys = Object.keys(ens).filter((k) => k === 'temperature_2m' || k.startsWith('temperature_2m_member'));
        const means = [];
        memberKeys.forEach((key) => {
            const arr = ens[key];
            let sum = 0, count = 0;
            indices.forEach((i) => {
                const v = arr[i];
                if (v != null && isFinite(v)) { sum += v; count++; }
            });
            if (count) means.push(sum / count);   // a member missing every hour this day is skipped entirely
        });
        if (!means.length) return null;

        means.sort((a, b) => a - b);
        return {
            min: means[0], max: means[means.length - 1],
            p10: quantile(means, 0.10), median: quantile(means, 0.5), p90: quantile(means, 0.90),
            spread: quantile(means, 0.90) - quantile(means, 0.10),
        };
    };


    const aqiBandFor = (aqi) => {
        for (let k = 0; k < AQI_BANDS.length; k++) if (aqi < AQI_BANDS[k].max) return AQI_BANDS[k];
        return AQI_BANDS[AQI_BANDS.length - 1];
    };

    // Highest of CAPE-derived and lifted-index-derived risk; an explicit
    // thunder weather_code floors the result at "moderate".
    const thunderRisk = (cape, liftedIndex, code) => {
        let step = -1;
        if (cape != null) {
            let k = 0;
            while (k < THUNDER_CAPE_STEPS.length && cape >= THUNDER_CAPE_STEPS[k]) k++;
            step = Math.max(step, k);
        }
        if (liftedIndex != null) {
            let k = 0;
            while (k < THUNDER_LI_STEPS.length && liftedIndex <= THUNDER_LI_STEPS[k]) k++;
            step = Math.max(step, k);
        }
        if (THUNDER_CODES.includes(code)) step = Math.max(step, 2);
        if (step < 0) return null;
        return THUNDER_LEVEL_NAMES[Math.min(step, THUNDER_LEVEL_NAMES.length - 1)];
    };

    /* ---------- shared markup fragments ---------- */
    // size 'wide' spans the whole row of the compact grid
    const TILE_OPEN = '<div class="detail-tile">';
    const TILE_OPEN_WIDE = '<div class="detail-tile detail-tile--wide">';
    const tileHtml = (title, body, note, size) => `
        ${size === 'wide' ? TILE_OPEN_WIDE : TILE_OPEN}
            <div class="t-cap-heading">${title}${note ? ` <span class="tile-note">${note}</span>` : ''}</div>
            ${body}
        </div>
    `;

    // The compact grid holds two tiles per row. Tiles come and go with the
    // weather, so a run of narrow tiles can end on an odd one out; widen
    // that last one instead of leaving a hole next to it.
    const compactTilesHtml = (tiles) => {
        const list = tiles.filter(Boolean);
        let runStart = 0;
        list.forEach((html, k) => {
            const wide = html.includes(TILE_OPEN_WIDE);
            const runEnd = wide || k === list.length - 1;
            if (!runEnd) return;
            const last = wide ? k - 1 : k;
            if (last >= runStart && (last - runStart + 1) % 2 === 1) list[last] = list[last].replace(TILE_OPEN, TILE_OPEN_WIDE);
            runStart = k + 1;
        });
        return list.join('');
    };

    // Wind direction is plain text: the compass point it blows from ("NW")
    const windFromHtml = (deg) => `<span class="t-cap">${getCompass(deg)}</span>`;

    // Same gradient + reveal trick as the main screen's UV bar
    const uvBarHtml = (uv) => {
        const pct = Math.max(0, Math.min(100, uv / 11 * 100));
        const size = pct > 0 ? `${(100 / (pct / 100)).toFixed(1)}% 100%` : '100% 100%';
        return `<div class="bar"><i class="uv-fill" style="width: ${pct.toFixed(1)}%; background-size: ${size};"></i></div>`;
    };

    // formatUv can return "<1", which must not look like a tag in innerHTML
    const uvTextHtml = (uv) => formatUv(uv).replace('<', '&lt;');

    const miniBarHtml = (pct, color) => `
        <div class="bar"><i style="width: ${Math.max(0, Math.min(100, pct)).toFixed(0)}%; background: ${color};"></i></div>
    `;

    const OPEN_METEO_URL = 'https://open-meteo.com/';
    const CAMS_URL = 'https://atmosphere.copernicus.eu/';   // Copernicus Atmosphere Monitoring Service

    // The page where people report a problem in any of the apps (repo `portfolio`). It shows everything it
    // gets from the address: the app, its version (the ?v= of this file) and the screen.
    const reportHtml = (screen) => {
        const version = new URL(document.querySelector('script[src*="app.js"]').src).searchParams.get('v') || '';
        const page = navigator.language.startsWith('bg') ? 'report/' : 'report/en/';
        const query = new URLSearchParams({ app: 'weather', v: version, s: screen });
        return `<a class="detail-report t-cap" href="https://ivanovp.site/${page}?${String(query).replace(/&/g, '&amp;')}" target="_blank" rel="noopener">${TXT.detail.report}</a>`;
    };

    // Bottom-of-popup credit line. The CAMS half only appears when this
    // hour/day actually has real air-quality or pollen content on screen —
    // not just the muted "forecast covers ~4-5 days" fallback line.
    const attributionHtml = (hasCams, screen) => {
        const A = TXT.detail.attribution;
        const openMeteoLink = `<a href="${OPEN_METEO_URL}" target="_blank" rel="noopener">${A.openMeteo}</a>`;
        const camsLink = `<a href="${CAMS_URL}" target="_blank" rel="noopener">${A.cams}</a>`;
        return `<div class="detail-attribution t-cap">`
            + `${A.weather} ${openMeteoLink}`
            + `${hasCams ? ` · ${A.airQuality} ${camsLink} ${A.viaOpenMeteo}` : ''}`
            + `</div>`
            + reportHtml(screen);
    };

    /* ---------- hour tiles ----------
       Compact: a title, one big value, at most one supporting line. Tiles
       that only matter sometimes (visibility, thunder, snow) hide otherwise. */
    const valueRowHtml = (value, unit, extra) => `
        <div class="tile-value-row">
            <span class="t-value">${value}</span>${unit ? `<span class="tile-unit">${unit}</span>` : ''}${extra || ''}
        </div>`;

    const precipitationTile = (i) => {
        const amount = hourlyValue('precipitation', i);
        const prob = hourlyValue('precipitation_probability', i);
        if (amount == null && prob == null) return '';

        const value = amount == null ? valueRowHtml(DASH)
            : amount > 0 ? valueRowHtml(fmtOr(amount, 1), 'mm')
            : valueRowHtml(TXT.detail.dry);
        return tileHtml(TXT.detail.precipitation, `
            ${value}
            ${prob != null ? `<div class="t-cap">${TXT.detail.chance} <span class="t-cap-accent">${fmtOr(prob, 0, '%')}</span></div>` : ''}
        `);
    };

    const windTile = (i) => {
        const speed = hourlyValue('wind_speed_10m', i);
        const gusts = hourlyValue('wind_gusts_10m', i);
        const dir = hourlyValue('wind_direction_10m', i);
        if (speed == null && gusts == null) return '';

        return tileHtml(TXT.detail.wind, `
            ${valueRowHtml(fmtOr(speed, 0), TXT.kmh, dir != null ? windFromHtml(dir) : '')}
            ${gusts != null ? `<div class="t-cap">${TXT.detail.gusts} ${fmtOr(gusts, 0, ' ' + TXT.kmh)}</div>` : ''}
        `);
    };

    const humidityTile = (i) => {
        const rh = hourlyValue('relative_humidity_2m', i);
        if (rh == null) return '';
        return tileHtml(TXT.detail.humidity, valueRowHtml(fmtOr(rh, 0), '%'));
    };

    const uvTile = (i) => {
        const uv = hourlyValue('uv_index', i);
        if (uv == null) return '';
        if (!(hourlyValue('is_day', i) === 1 || uv > 0)) return '';   // night with no UV — nothing to say

        return tileHtml(TXT.detail.uvIndex, `
            ${valueRowHtml(uvTextHtml(uv), '', `<span class="t-cap">${getUvLabel(uv)}</span>`)}
            ${uvBarHtml(uv)}
        `);
    };

    // Only when it is poor enough to matter (fog, heavy precipitation)
    const visibilityTile = (i) => {
        const metres = hourlyValue('visibility', i);   // API reports metres
        if (metres == null || metres / 1000 >= VISIBILITY_TILE_BELOW_KM) return '';
        const km = metres / 1000;

        return tileHtml(TXT.detail.visibility, `
            ${valueRowHtml(km.toFixed(1), 'km')}
            <div class="t-cap">${wordFor(VISIBILITY_WORDS, km)}</div>
        `);
    };

    // Only at "moderate" or above; the raw CAPE / lifted index stay internal
    const thunderTile = (i) => {
        const level = thunderRisk(hourlyValue('cape', i), hourlyValue('lifted_index', i), hourlyValue('weather_code', i));
        if (level !== 'moderate' && level !== 'high') return '';
        return tileHtml(TXT.detail.thunder, valueRowHtml(TXT.detail.thunderLevels[level]), TXT.detail.estimated);
    };

    const snowTile = (i) => {
        const snowfall = hourlyValue('snowfall', i);   // cm
        if (snowfall == null || snowfall <= 0) return '';
        return tileHtml(TXT.detail.snow, valueRowHtml(fmtOr(snowfall, 1), 'cm'));
    };

    /* ---------- air quality + pollen ---------- */
    const airQualitySection = (i) => {
        const aq = aqAt(i);
        const aqi = aq ? aq.european_aqi : null;
        if (!aq || aqi == null) {
            return `<section class="detail-section">
                <div class="t-cap-heading">${TXT.detail.airQuality}</div>
                <div class="t-cap section-muted">${TXT.detail.aqUnavailable}</div>
            </section>`;
        }

        const band = aqiBandFor(aqi);
        const markerPct = Math.max(0, Math.min(100, aqi / AQI_SCALE_MAX * 100));

        return `<section class="detail-section">
            <div class="t-cap-heading">${TXT.detail.airQuality}</div>
            <div class="aq-head">
                <span class="t-value">${fmtOr(aqi, 0)}</span>
                <span class="aq-band" style="--band: ${band.color};">${band.name}</span>
                <span class="t-cap">${TXT.detail.aqiLabel}</span>
            </div>
            <div class="aq-scale">
                ${AQI_BANDS.map((b) => `<span class="aq-scale-band" style="background: ${b.color};"></span>`).join('')}
                <span class="aq-marker" style="left: ${markerPct.toFixed(1)}%;"></span>
            </div>
        </section>`;
    };

    // Only species above the lowest band; the whole section hides otherwise
    const pollenSection = (i) => {
        const aq = aqAt(i);
        if (!aq) return '';
        const notable = Object.keys(TXT.detail.pollenSpecies).filter((k) => aq[k] != null && aq[k] >= POLLEN_NOTABLE_FROM);
        if (!notable.length) return '';

        return `<section class="detail-section">
            <div class="t-cap-heading">${TXT.detail.pollen}</div>
            ${notable.map((k) => `<div class="pollen-row">
                <span class="t-body pollen-name">${TXT.detail.pollenSpecies[k]}</span>
                ${miniBarHtml(aq[k] / POLLEN_BAR_FULL * 100, 'var(--accent)')}
                <span class="t-cap pollen-value">${wordFor(POLLEN_LEVELS, aq[k])}</span>
            </div>`).join('')}
        </section>`;
    };

    /* =====================================================================
       Day popup — aggregation and wording.
       Builds on the hour popup's constants/helpers; only genuinely
       day-scoped thresholds are introduced here.
       ===================================================================== */

    // An hour joins a precipitation window on either trigger
    const PRECIP_WINDOW_MM = 0.2;
    const PRECIP_WINDOW_PROB = 50;
    const PRECIP_WINDOW_MAX_GAP = 1;      // merge windows split by ≤ this many dry hours
    const UV_PROTECTION_FROM = 3;         // uv_index at/above which protection is advised (and the UV tile shows)

    // Summary sentence triggers
    const SUMMARY_GUST_KMH = 45;
    const SUMMARY_UV_HIGH = 6;
    const SUMMARY_SMALL_CHANCE_PCT = 30;
    const SUMMARY_MAX_EXTRAS = 2;         // highlights appended after the base sentence

    /* ---------- daily accessors ---------- */
    const dailyValue = (key, d) => {
        if (!lastRender) return null;
        const arr = lastRender.data.daily[key];
        const v = arr ? arr[d] : null;
        return (v != null && isFinite(v)) ? v : null;
    };

    // sunrise / sunset / moonrise / moonset are ISO strings, not numbers
    const dailyText = (key, d) => {
        if (!lastRender) return null;
        const arr = lastRender.data.daily[key];
        const v = arr ? arr[d] : null;
        return (typeof v === 'string' && v) ? v : null;
    };

    const formatTempRange = TXT.tempRange;

    // "14:00–18:00", or just "14:00" when the window is a single hour
    const formatHourRange = (fromIndex, toIndex) => {
        const times = lastRender.data.hourly.time;
        return fromIndex === toIndex
            ? formatHour(times[fromIndex])
            : `${formatHour(times[fromIndex])}–${formatHour(times[toIndex])}`;
    };

    // A wet window lasts until its last hour is over: the hours 14, 15, 16 and
    // 17 are "14:00–18:00". The very last hour is never wet (see
    // alignPrecipitation), so there is always a next one to take the end from.
    const formatWetWindow = (w) => formatHourRange(w.from, w.to === w.from ? w.to : w.to + 1);

    const formatDuration = (seconds) => {
        if (seconds == null) return DASH;
        const mins = Math.round(seconds / 60);
        return `${Math.floor(mins / 60)}h ${mins % 60}min`;   // "14h 2min"
    };

    /* ---------- aggregation ---------- */
    // Highest value of one hourly variable over the day, or null when unknown
    const maxOver = (indices, key) => {
        let max = null;
        indices.forEach((i) => {
            const v = hourlyValue(key, i);
            if (v != null && (max === null || v > max)) max = v;
        });
        return max;
    };

    // Consecutive wet hours, merged across short dry gaps.
    // `from`/`to` are absolute hourly indices so callers can format the times.
    const precipitationWindows = (indices) => {
        const wet = indices.map((i) => {
            const mm = hourlyValue('precipitation', i);
            const prob = hourlyValue('precipitation_probability', i);
            return (mm != null && mm >= PRECIP_WINDOW_MM) || (prob != null && prob >= PRECIP_WINDOW_PROB);
        });

        const runs = [];
        let start = -1;
        for (let k = 0; k <= wet.length; k++) {
            if (k < wet.length && wet[k]) { if (start === -1) start = k; }
            else if (start !== -1) { runs.push([start, k - 1]); start = -1; }
        }

        const merged = [];
        runs.forEach((run) => {
            const prev = merged[merged.length - 1];
            if (prev && (run[0] - prev[1] - 1) <= PRECIP_WINDOW_MAX_GAP) prev[1] = run[1];
            else merged.push([run[0], run[1]]);
        });

        return merged.map(([a, b]) => {
            let mm = null, cm = null, maxProb = null;
            for (let k = a; k <= b; k++) {
                const v = hourlyValue('precipitation', indices[k]);
                if (v != null) mm = (mm || 0) + v;
                const s = hourlyValue('snowfall', indices[k]);
                if (s != null) cm = (cm || 0) + s;
                const p = hourlyValue('precipitation_probability', indices[k]);
                if (p != null) maxProb = maxProb === null ? p : Math.max(maxProb, p);
            }
            // cm is the window's snowfall depth; mm is its water equivalent
            return { from: indices[a], to: indices[b], mm, cm, maxProb };
        });
    };

    const aggregateDay = (dayIndex) => {
        const indices = hourIndicesForDay(dayIndex);
        if (!indices.length) return null;

        const capeMax = maxOver(indices, 'cape');   // feeds the thunder tile and summary

        // UV protection window: first → last hour at or above the threshold
        let uvFrom = null, uvTo = null;
        indices.forEach((i) => {
            const v = hourlyValue('uv_index', i);
            if (v == null || v < UV_PROTECTION_FROM) return;
            if (uvFrom === null) uvFrom = i;
            uvTo = i;
        });

        // Air quality: the day's worst hour — a day near the end of the range
        // may be only partly covered
        let aqiMax = null, aqHours = 0;
        indices.forEach((i) => {
            const aq = aqAt(i);
            if (!aq) return;
            aqHours++;
            if (aq.european_aqi != null && (aqiMax === null || aq.european_aqi > aqiMax)) aqiMax = aq.european_aqi;
        });

        // Pollen peak per species, with the hour it peaks
        const pollen = {};
        Object.keys(TXT.detail.pollenSpecies).forEach((key) => {
            let peak = null, seen = false;
            indices.forEach((i) => {
                const aq = aqAt(i);
                const v = aq ? aq[key] : null;
                if (v == null) return;
                seen = true;
                if (peak === null || v > peak) peak = v;
            });
            if (seen) pollen[key] = { value: peak };
        });

        return {
            indices,
            capeMax,
            precipitationWindows: precipitationWindows(indices),
            uvProtectionWindow: uvFrom === null ? null : { from: uvFrom, to: uvTo },
            airQuality: aqHours ? { max: aqiMax } : null,
            pollen,
        };
    };

    /* ---------- summary sentences ---------- */
    const daySummary = (dayIndex, agg) => {
        const code = dailyValue('weather_code', dayIndex);
        const hi = dailyValue('temperature_2m_max', dayIndex);
        const lo = dailyValue('temperature_2m_min', dayIndex);
        const S = TXT.day.summary;

        const parts = [];
        parts.push((hi != null && lo != null)
            ? S.base(getWeatherCondition(code), formatTempRange(Math.round(lo), Math.round(hi)))
            : S.baseNoTemp(getWeatherCondition(code)));

        const extras = [];
        const windows = agg ? agg.precipitationWindows : [];
        const snowSum = dailyValue('snowfall_sum', dayIndex);
        const maxProb = dailyValue('precipitation_probability_max', dayIndex);

        if (windows.length) {
            const w = windows.slice().sort((a, b) => (b.mm || 0) - (a.mm || 0))[0];   // the wettest, not the first
            const isSnow = snowSum != null && snowSum > 0;
            // A window can be triggered by amount alone, so only call it
            // "likely" when the probability actually backs that up
            const confident = w.maxProb != null && w.maxProb >= PRECIP_WINDOW_PROB;
            // A snow window is quoted as depth, not as water equivalent
            const amount = isSnow
                ? (w.cm > 0 ? `${Math.round(w.cm * 10) / 10} cm` : null)
                : (w.mm > 0 ? `${Math.round(w.mm * 10) / 10} mm` : null);
            extras.push(S.precipWindow(
                isSnow ? S.snowWord : S.rainWord,
                confident ? S.likelyWord : S.possibleWord,
                formatWetWindow(w),
                amount
            ));
        } else if (maxProb != null && maxProb >= SUMMARY_SMALL_CHANCE_PCT) {
            extras.push(S.smallChance(Math.round(maxProb)));
        }

        const gust = dailyValue('wind_gusts_10m_max', dayIndex);
        if (gust != null && gust >= SUMMARY_GUST_KMH) extras.push(S.gusts(Math.round(gust)));

        const uvMax = dailyValue('uv_index_max', dayIndex);
        if (uvMax != null && uvMax >= SUMMARY_UV_HIGH) extras.push(S.highUv(Math.round(uvMax)));

        if (agg && agg.capeMax != null) {
            const risk = thunderRisk(agg.capeMax, null, code);
            if (risk === 'moderate' || risk === 'high') {
                extras.push(S.thunder(TXT.detail.thunderLevels[risk]));
            }
        }

        if (snowSum != null && snowSum > 0) extras.push(S.snow(Math.round(snowSum * 10) / 10));

        return parts.concat(extras.slice(0, SUMMARY_MAX_EXTRAS)).join(' ');
    };

    /* ---------- day-scoped visuals ---------- */
    const sunArcHtml = (sunriseIso, sunsetIso, nowIso) => {
        const baseY = 52, apex = 10, x0 = 12, x1 = 188;
        let marker = '';
        if (nowIso && sunriseIso && sunsetIso) {
            const sr = toMin(sunriseIso), ss = toMin(sunsetIso), now = toMin(nowIso);
            if (ss > sr && now >= sr && now <= ss) {
                const t = (now - sr) / (ss - sr);
                const x = x0 + (x1 - x0) * t;
                const y = baseY - (baseY - apex) * Math.sin(Math.PI * t);
                marker = `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="#ffc531" stroke="rgba(0,0,0,0.35)" stroke-width="1"></circle>`;
            }
        }
        return `<svg class="sun-arc" viewBox="0 0 200 64" width="100%" height="64" aria-hidden="true">
            <path d="M${x0} ${baseY} A ${(x1 - x0) / 2} ${baseY - apex} 0 0 1 ${x1} ${baseY}" fill="none"
                stroke="rgba(255,255,255,0.30)" stroke-width="1.5" stroke-dasharray="4 4"></path>
            <line x1="6" y1="${baseY}" x2="194" y2="${baseY}" stroke="rgba(255,255,255,0.25)" stroke-width="1"></line>
            ${marker}
        </svg>`;
    };

    /* ---------- day tiles ----------
       Same compact style as the hour popup: a title, one big value, a line
       or two. Tiles that only matter sometimes (UV, thunder, snow) hide
       otherwise; the wider ones (wet windows, sun) span the full row. */
    const dayPrecipitationTile = (d, agg) => {
        const sum = dailyValue('precipitation_sum', d);
        const prob = dailyValue('precipitation_probability_max', d);
        const snow = dailyValue('snowfall_sum', d);
        if (sum == null && prob == null) return '';

        const isSnowDay = snow != null && snow > 0;
        const windows = (agg ? agg.precipitationWindows : []).map((w) => {
            // A window can be probability-only, with no accumulation to quote
            const amount = isSnowDay && w.cm > 0 ? fmtOr(w.cm, 1, ' cm')
                : w.mm > 0 ? fmtOr(w.mm, 1, ' mm')
                : fmtOr(w.maxProb, 0, '%');
            return `<div class="tile-row"><span class="t-cap">${formatWetWindow(w)}</span><span class="t-cap-emph">${amount}</span></div>`;
        }).join('');

        const value = sum == null ? valueRowHtml(DASH)
            : sum > 0 ? valueRowHtml(fmtOr(sum, 1), 'mm')
            : valueRowHtml(TXT.detail.dry);
        return tileHtml(TXT.detail.precipitation, `
            ${value}
            ${prob != null ? `<div class="t-cap">${TXT.detail.chance} <span class="t-cap-accent">${fmtOr(prob, 0, '%')}</span></div>` : ''}
            ${windows}
        `, null, windows ? 'wide' : '');
    };

    const dayWindTile = (d) => {
        const max = dailyValue('wind_speed_10m_max', d);
        const gust = dailyValue('wind_gusts_10m_max', d);
        const dir = dailyValue('wind_direction_10m_dominant', d);
        if (max == null && gust == null) return '';

        return tileHtml(TXT.detail.wind, `
            ${valueRowHtml(fmtOr(max, 0), TXT.kmh, dir != null ? windFromHtml(dir) : '')}
            ${gust != null ? `<div class="t-cap">${TXT.detail.gusts} ${fmtOr(gust, 0, ' ' + TXT.kmh)}</div>` : ''}
        `);
    };

    const dayFeelsTile = (d) => {
        const hi = dailyValue('apparent_temperature_max', d);
        const lo = dailyValue('apparent_temperature_min', d);
        if (hi == null || lo == null) return '';
        return tileHtml(TXT.detail.feelsLike, valueRowHtml(formatTempRange(Math.round(lo), Math.round(hi))));
    };

    const daySunTile = (d) => {
        const sunrise = dailyText('sunrise', d);
        const sunset = dailyText('sunset', d);
        const daylight = dailyValue('daylight_duration', d);
        if (!sunrise && !sunset && daylight == null) return '';
        const nowIso = (d === 0 && lastRender.data.current) ? lastRender.data.current.time : null;
        const item = (label, value) => `<span class="t-cap">${label} <span class="t-cap-emph">${value}</span></span>`;

        return tileHtml(TXT.day.sun, `
            ${sunArcHtml(sunrise, sunset, nowIso)}
            <div class="sun-times">
                ${item(TXT.day.sunrise, sunrise ? formatClock(sunrise) : DASH)}
                ${item(TXT.day.sunset, sunset ? formatClock(sunset) : DASH)}
                ${daylight != null ? item(TXT.day.daylight, formatDuration(daylight)) : ''}
            </div>
        `, null, 'wide');
    };

    // Only on days where protection is advised at some hour
    const dayUvTile = (d, agg) => {
        const max = dailyValue('uv_index_max', d);
        if (max == null || max < UV_PROTECTION_FROM) return '';
        const window = agg ? agg.uvProtectionWindow : null;

        return tileHtml(TXT.detail.uvIndex, `
            ${valueRowHtml(uvTextHtml(max), '', `<span class="t-cap">${getUvLabel(max)}</span>`)}
            ${uvBarHtml(max)}
            ${window ? `<div class="t-cap">${TXT.day.protection(formatHourRange(window.from, window.to))}</div>` : ''}
        `);
    };

    // Only at "moderate" or above, like the hour popup
    const dayThunderTile = (d, agg) => {
        const level = thunderRisk(agg ? agg.capeMax : null, null, dailyValue('weather_code', d));
        if (level !== 'moderate' && level !== 'high') return '';
        return tileHtml(TXT.detail.thunder, valueRowHtml(TXT.detail.thunderLevels[level]), TXT.detail.estimated);
    };

    const daySnowTile = (d) => {
        const snowSum = dailyValue('snowfall_sum', d);   // cm
        if (snowSum == null || snowSum <= 0) return '';
        return tileHtml(TXT.detail.snow, valueRowHtml(fmtOr(snowSum, 1), 'cm'));
    };

    // Shown once real ensemble stats exist for this day; a subtle skeleton
    // while the (lazily-triggered) request is in flight; hidden otherwise
    // (no ensemble support, or the fetch already failed).
    const dayConfidenceTile = (d) => {
        const stats = ensembleStatsForDay(d);
        if (!stats) {
            if (!ensembleLoading) return '';
            return tileHtml(TXT.day.confidenceTile.title, `
                <div class="confidence-skeleton-line" style="width: 40%;"></div>
                <div class="confidence-skeleton-line" style="width: 85%;"></div>
            `, null, 'wide');
        }

        const level = stats.spread <= ENSEMBLE_SPREAD_HIGH_C ? 'high'
            : stats.spread <= ENSEMBLE_SPREAD_MEDIUM_C ? 'medium' : 'low';

        return tileHtml(TXT.day.confidenceTile.title, `
            ${valueRowHtml(`<span class="confidence-${level}">${TXT.detail.confidenceLevels[level]}</span>`)}
            <div class="t-cap">${TXT.day.confidenceTile.range(Math.round(stats.p10), Math.round(stats.p90))}</div>
        `, null, 'wide');
    };

    /* ---------- day air quality + pollen ---------- */
    const dayAirQualitySection = (d, agg) => {
        const aq = agg ? agg.airQuality : null;
        if (!aq || aq.max == null) {
            return `<section class="detail-section">
                <div class="t-cap-heading">${TXT.detail.airQuality}</div>
                <div class="t-cap section-muted">${TXT.detail.aqUnavailable}</div>
            </section>`;
        }

        const band = aqiBandFor(aq.max);
        const markerPct = Math.max(0, Math.min(100, aq.max / AQI_SCALE_MAX * 100));

        return `<section class="detail-section">
            <div class="t-cap-heading">${TXT.detail.airQuality}</div>
            <div class="aq-head">
                <span class="t-value">${fmtOr(aq.max, 0)}</span>
                <span class="aq-band" style="--band: ${band.color};">${band.name}</span>
                <span class="t-cap">${TXT.day.aqiMax}</span>
            </div>
            <div class="aq-scale">
                ${AQI_BANDS.map((b) => `<span class="aq-scale-band" style="background: ${b.color};"></span>`).join('')}
                <span class="aq-marker" style="left: ${markerPct.toFixed(1)}%;"></span>
            </div>
        </section>`;
    };

    // Each species' peak for the day, only those above "Low"
    const dayPollenSection = (d, agg) => {
        if (!agg) return '';
        const notable = Object.keys(agg.pollen).filter((k) => agg.pollen[k].value >= POLLEN_NOTABLE_FROM);
        if (!notable.length) return '';

        return `<section class="detail-section">
            <div class="t-cap-heading">${TXT.detail.pollen} <span class="tile-note">${TXT.day.pollenPeak}</span></div>
            ${notable.map((k) => `<div class="pollen-row">
                <span class="t-body pollen-name">${TXT.detail.pollenSpecies[k]}</span>
                ${miniBarHtml(agg.pollen[k].value / POLLEN_BAR_FULL * 100, 'var(--accent)')}
                <span class="t-cap pollen-value">${wordFor(POLLEN_LEVELS, agg.pollen[k].value)}</span>
            </div>`).join('')}
        </section>`;
    };

    /* =====================================================================
       Detail popup (hour / day)
       ===================================================================== */
    const mainEl = document.querySelector('main');
    const detailOverlay = document.getElementById('detail-overlay');
    const detailDialog = document.getElementById('detail-dialog');
    const detailHeader = document.getElementById('detail-header');
    const detailBackBtn = document.getElementById('detail-back');
    const detailPrevBtn = document.getElementById('detail-prev');
    const detailNextBtn = document.getElementById('detail-next');
    const detailCloseBtn = document.getElementById('detail-close');
    const detailTitleEl = document.getElementById('detail-title');
    const detailBodyEl = document.getElementById('detail-body');

    detailBackBtn.querySelector('span').textContent = TXT.back;
    detailBackBtn.setAttribute('aria-label', TXT.back);
    detailPrevBtn.setAttribute('aria-label', TXT.previous);
    detailNextBtn.setAttribute('aria-label', TXT.next);
    detailCloseBtn.setAttribute('aria-label', TXT.close);

    const DETAIL_ANIM_MS = 340; // CSS --sheet-ms (320ms) + slack

    let detailState = null;      // { view: 'hour'|'day', hourIndex, dayIndex, fromDay } or null
    let detailOpen = false;
    let detailTriggerEl = null;  // element to restore focus to on close

    // A ±12 h window around the hour, kept at a full 25 points by sliding the
    // window at the array edges rather than letting it shrink.
    const hourWindowIndices = (hourIndex, span) => {
        if (!lastRender) return [];
        const n = lastRender.data.hourly.time.length;
        const width = Math.min(span, n);
        let start = hourIndex - Math.floor(span / 2);
        if (start < 0) start = 0;
        if (start + width > n) start = n - width;
        const out = [];
        for (let i = start; i < start + width; i++) out.push(i);
        return out;
    };

    const renderHourDetail = (hourIndex, bodyEl) => {
        const i = hourIndex;
        const temp = hourlyValue('temperature_2m', i);
        const feels = hourlyValue('apparent_temperature', i);
        const code = hourlyValue('weather_code', i);
        const isDay = hourlyValue('is_day', i) === 1;
        const hasCams = aqAt(i) != null;   // same per-hour CAMS row backs both AQ and pollen

        const tiles = compactTilesHtml([
            precipitationTile(i),
            windTile(i),
            humidityTile(i),
            uvTile(i),
            visibilityTile(i),
            thunderTile(i),
            snowTile(i),
        ]);

        bodyEl.innerHTML = `
            <div class="detail-cols">
                <div class="detail-col-main">
                    <div class="detail-hero">
                        <div class="detail-hero-icon">${getIcon(code, isDay, 64)}</div>
                        <div class="detail-hero-text">
                            <div class="t-condition">${getWeatherCondition(code)}</div>
                            <div class="detail-hero-temp">${degText(temp)}</div>
                            ${feels != null ? `<div class="t-cap">${TXT.detail.feelsLike} ${degText(feels)}</div>` : ''}
                        </div>
                    </div>
                    <div class="detail-chart-host"></div>
                </div>
                <div class="detail-col-side">
                    <div class="detail-tiles detail-tiles--compact">${tiles}</div>
                    ${airQualitySection(i)}
                    ${pollenSection(i)}
                </div>
            </div>
            ${attributionHtml(hasCams, 'Hour')}
        `;

        mountChartTabs(bodyEl.querySelector('.detail-chart-host'), {
            indices: hourWindowIndices(hourIndex, 25),
            highlightIndex: hourIndex,
        });
    };

    // One scrollable hour per card; same fixed-size discipline as the main
    // rail so re-rendering never shifts the layout.
    const dayHourStripHtml = (indices, currentIndex, scrollTargetIndex) => {
        const times = lastRender.data.hourly.time;
        const cards = indices.map((i) => {
            const temp = hourlyValue('temperature_2m', i);
            const prob = hourlyValue('precipitation_probability', i);
            const wind = hourlyValue('wind_speed_10m', i);
            const code = hourlyValue('weather_code', i);
            const isDay = hourlyValue('is_day', i) === 1;
            const label = `${formatHour(times[i])}, ${degText(temp)}, ${getWeatherCondition(code)}`;
            return `
                <div class="day-hour-card${i === currentIndex ? ' is-now' : ''}" data-hour-index="${i}"
                    ${i === scrollTargetIndex ? 'data-scroll-target="1"' : ''}
                    role="button" tabindex="0" aria-label="${label}">
                    <div class="t-cap">${i === currentIndex ? TXT.now : formatHour(times[i])}</div>
                    <div class="day-hour-icon">${getIcon(code, isDay, 30)}</div>
                    <div class="t-body-emph">${degText(temp)}</div>
                    <div class="t-cap-accent">${prob == null ? DASH : Math.round(prob) + '%'}</div>
                    <div class="t-cap">${wind == null ? DASH : Math.round(wind)}</div>
                </div>`;
        }).join('');

        return `<div class="day-hour-strip" role="list">${cards}</div>`;
    };

    const renderDayDetail = (dayIndex, bodyEl) => {
        const d = dayIndex;
        const agg = aggregateDay(d);
        const indices = agg ? agg.indices : [];

        // Today highlights (and scrolls to) the live hour; other days open at sunrise
        const hourly = lastRender.data.hourly;
        const currentIndex = d === 0 ? currentHourIndex(hourly.time, lastRender.data.current.time) : -1;
        let scrollTarget = currentIndex;
        if (scrollTarget < 0 || indices.indexOf(scrollTarget) === -1) {
            const sunrise = dailyText('sunrise', d);
            scrollTarget = sunrise
                ? (indices.find((i) => hourly.time[i].slice(11, 13) === sunrise.slice(11, 13)) ?? indices[0])
                : indices[0];
        }

        const tiles = compactTilesHtml([
            dayPrecipitationTile(d, agg),
            dayWindTile(d),
            dayFeelsTile(d),
            dayUvTile(d, agg),
            dayThunderTile(d, agg),
            daySnowTile(d),
            daySunTile(d),
            dayConfidenceTile(d),
        ]);

        // AQ and pollen coverage can differ by a day near the end of the AQ
        // range, so either one having real content earns the CAMS credit
        const hasCams = !!(agg && (
            (agg.airQuality && agg.airQuality.max != null) || Object.keys(agg.pollen).length
        ));

        bodyEl.innerHTML = `
            <div class="detail-cols">
                <div class="detail-col-main">
                    <div class="day-summary t-body">${daySummary(d, agg)}</div>
                    <div class="detail-chart-host"></div>
                    ${indices.length ? `
                        <div class="day-hour-block">
                            <div class="t-cap-heading">${TXT.day.hours}</div>
                            ${dayHourStripHtml(indices, currentIndex, scrollTarget)}
                        </div>` : ''}
                </div>
                <div class="detail-col-side">
                    <div class="detail-tiles detail-tiles--compact">${tiles}</div>
                    ${dayAirQualitySection(d, agg)}
                    ${dayPollenSection(d, agg)}
                </div>
            </div>
            ${attributionHtml(hasCams, 'Day')}
        `;

        mountChartTabs(bodyEl.querySelector('.detail-chart-host'), {
            indices,
            highlightIndex: currentIndex >= 0 ? currentIndex : null,
        });

        // Runs after the dialog is on screen, so offsetLeft is measurable
        // even on the first open (where the body renders while still hidden).
        requestAnimationFrame(() => {
            const strip = bodyEl.querySelector('.day-hour-strip');
            if (!strip) return;
            const target = strip.querySelector('[data-scroll-target="1"]');
            if (!target) return;
            strip.scrollLeft = Math.max(0, target.offsetLeft - strip.clientWidth / 2 + target.clientWidth / 2);
        });
    };

    // preserveScroll keeps the reading position when the body is re-rendered
    // in place (e.g. air quality landing after the popup already opened).
    const renderDetail = (preserveScroll) => {
        if (!detailState || !lastRender) return;
        const { hourly, daily, current } = lastRender.data;
        const keptScroll = preserveScroll ? detailBodyEl.scrollTop : 0;

        if (detailState.view === 'day') ensureEnsembleLoaded();   // lazy: only the day popup shows confidence
        destroyChartMounts();   // the body is about to be replaced wholesale

        detailBackBtn.classList.toggle('hidden', !detailState.fromDay);

        if (detailState.view === 'hour') {
            const i = detailState.hourIndex;
            const iso = hourly.time[i];
            const dateStr = iso.slice(0, 10);
            const isNow = i === currentHourIndex(hourly.time, current.time);
            const weekday = getDayName(dateStr, detailState.dayIndex);
            detailTitleEl.textContent = `${weekday}, ${formatMonthDay(dateStr)} · ${formatHour(iso)}`
                + (isNow ? ` · ${TXT.now}` : '');
            detailPrevBtn.disabled = i <= 0;
            detailNextBtn.disabled = i >= hourly.time.length - 1;
            renderHourDetail(i, detailBodyEl);
        } else {
            const i = detailState.dayIndex;
            const weekday = getDayName(daily.time[i], i);
            detailTitleEl.textContent = `${weekday}, ${formatMonthDay(daily.time[i])}`;
            detailPrevBtn.disabled = i <= 0;
            detailNextBtn.disabled = i >= daily.time.length - 1;
            renderDayDetail(i, detailBodyEl);
        }
        detailBodyEl.scrollTop = keptScroll;
    };

    const trapDetailTab = (e) => {
        const focusables = Array.from(detailDialog.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )).filter((el) => el.offsetParent !== null);
        if (focusables.length === 0) { e.preventDefault(); return; }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault(); first.focus();
        }
    };

    const navigateDetail = (delta) => {
        if (!detailOpen || !detailState || !lastRender) return;
        if (detailState.view === 'hour') {
            const times = lastRender.data.hourly.time;
            const next = detailState.hourIndex + delta;
            if (next < 0 || next >= times.length) return;
            detailState.hourIndex = next;
            detailState.dayIndex = dayIndexForHour(next);
        } else {
            const days = lastRender.data.daily.time;
            const next = detailState.dayIndex + delta;
            if (next < 0 || next >= days.length) return;
            detailState.dayIndex = next;
        }
        renderDetail();
    };

    const onDetailKeydown = (e) => {
        if (e.key === 'Escape') { e.stopPropagation(); closeDetail(); return; }
        if (e.key === 'Tab') { trapDetailTab(e); return; }
        const activeTag = document.activeElement && document.activeElement.tagName;
        if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;
        if (e.key === 'ArrowLeft') { e.preventDefault(); navigateDetail(-1); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); navigateDetail(1); }
    };

    const openDetail = (view, index, triggerEl) => {
        if (!lastRender) return;
        detailState = view === 'hour' ? { view: 'hour', hourIndex: index, dayIndex: dayIndexForHour(index), fromDay: false }
            : { view: 'day', hourIndex: null, dayIndex: index, fromDay: false };
        renderDetail();
        if (detailOpen) return;

        detailOpen = true;
        detailTriggerEl = triggerEl || document.activeElement;
        detailOverlay.classList.remove('hidden');
        detailDialog.classList.remove('hidden');
        document.body.classList.add('detail-open');
        if ('inert' in mainEl) mainEl.inert = true;
        else mainEl.setAttribute('aria-hidden', 'true');
        document.addEventListener('keydown', onDetailKeydown);
        // Force a style flush so the transition starts from the closed state;
        // a lone rAF is not always enough (Safari can batch both states)
        void detailDialog.offsetWidth;
        detailOverlay.classList.add('is-open');
        detailDialog.classList.add('is-open');
        // Charts mounted above measured a display:none box — redraw now that
        // the dialog has a real size
        chartMounts.forEach((m) => m.redraw());
        detailDialog.focus({ preventScroll: true });
    };

    const closeDetail = () => {
        if (!detailOpen) return;
        detailOpen = false;
        document.removeEventListener('keydown', onDetailKeydown);
        detailOverlay.classList.remove('is-open');
        detailDialog.classList.remove('is-open');
        detailDialog.style.transform = ''; // let the CSS closed-state transform animate from any drag offset
        document.body.classList.remove('detail-open');
        if ('inert' in mainEl) mainEl.inert = false;
        else mainEl.removeAttribute('aria-hidden');

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const hide = () => {
            if (detailOpen) return;   // reopened during the close animation
            detailOverlay.classList.add('hidden');
            detailDialog.classList.add('hidden');
            detailDialog.style.transform = '';
            destroyChartMounts();
            detailBodyEl.innerHTML = '';
        };
        if (reduced) hide(); else setTimeout(hide, DETAIL_ANIM_MS);

        // preventScroll: refocusing must not jump the page under the closing sheet
        if (detailTriggerEl && document.contains(detailTriggerEl)) detailTriggerEl.focus({ preventScroll: true });
        detailTriggerEl = null;
        detailState = null;
        wakeSky();
    };

    // Called from within the day view's own content (later task) to drill into
    // one of that day's hours, remembering the day to come "← Back" to.
    const openHourFromDay = (hourIndex) => {
        if (!lastRender || !detailOpen) return;
        const dayIndex = detailState ? detailState.dayIndex : dayIndexForHour(hourIndex);
        detailState = { view: 'hour', hourIndex, dayIndex, fromDay: true };
        renderDetail();
    };

    const refreshDetail = () => {
        if (!detailOpen || !detailState || !lastRender) return;
        if (detailState.view === 'hour') {
            const maxIdx = lastRender.data.hourly.time.length - 1;
            detailState.hourIndex = Math.min(detailState.hourIndex, maxIdx);
            detailState.dayIndex = dayIndexForHour(detailState.hourIndex);
        } else {
            const maxIdx = lastRender.data.daily.time.length - 1;
            detailState.dayIndex = Math.min(detailState.dayIndex, maxIdx);
        }
        renderDetail(true);
    };

    // Day popup hour strip → drill into that hour (delegated, so it survives
    // every re-render of the body)
    detailBodyEl.addEventListener('click', (e) => {
        const card = e.target.closest('.day-hour-card');
        if (!card) return;
        openHourFromDay(Number(card.dataset.hourIndex));
    });
    detailBodyEl.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const card = e.target.closest('.day-hour-card');
        if (!card) return;
        e.preventDefault();
        openHourFromDay(Number(card.dataset.hourIndex));
    });

    detailCloseBtn.addEventListener('click', closeDetail);
    detailPrevBtn.addEventListener('click', () => navigateDetail(-1));
    detailNextBtn.addEventListener('click', () => navigateDetail(1));
    detailBackBtn.addEventListener('click', () => {
        if (!detailState || !detailState.fromDay) return;
        detailState = { view: 'day', hourIndex: null, dayIndex: detailState.dayIndex, fromDay: false };
        renderDetail();
    });

    // Close on overlay click, but only if press AND release both landed on the
    // overlay itself — a text selection dragged off the dialog must not close it.
    let overlayPressStartedHere = false;
    detailOverlay.addEventListener('pointerdown', (e) => {
        overlayPressStartedHere = e.target === detailOverlay;
    });
    detailOverlay.addEventListener('pointerup', (e) => {
        if (overlayPressStartedHere && e.target === detailOverlay) closeDetail();
        overlayPressStartedHere = false;
    });

    // On a phone the window can be dragged down to close it: only the header starts a
    // drag, so body scrolling elsewhere in the dialog is unaffected.
    const isMobileDetailLayout = () => !wideLayout.matches;
    let dragPointerId = null;
    let dragStartY = 0;
    let dragCurrentY = 0;
    let dragStartTime = 0;

    const onDragStart = (e) => {
        if (!isMobileDetailLayout() || dragPointerId !== null || e.target.closest('button')) return;
        dragPointerId = e.pointerId;
        dragStartY = e.clientY;
        dragCurrentY = 0;
        dragStartTime = performance.now();
        detailDialog.classList.add('is-dragging');
        try { e.currentTarget.setPointerCapture(dragPointerId); } catch (err) { /* unsupported — drag still tracks via listeners */ }
    };
    const onDragMove = (e) => {
        if (dragPointerId === null || e.pointerId !== dragPointerId) return;
        dragCurrentY = Math.max(0, e.clientY - dragStartY);
        detailDialog.style.transform = `translate(-50%, calc(-50% + ${dragCurrentY}px))`;
    };
    const onDragEnd = (e) => {
        if (dragPointerId === null || e.pointerId !== dragPointerId) return;
        dragPointerId = null;
        detailDialog.classList.remove('is-dragging');
        const elapsed = Math.max(1, performance.now() - dragStartTime);
        const velocity = dragCurrentY / elapsed; // px/ms
        if (dragCurrentY > 120 || (dragCurrentY > 20 && velocity > 0.5)) {
            closeDetail();
        } else {
            detailDialog.style.transform = '';
        }
        dragCurrentY = 0;
    };
    [detailHeader].forEach((el) => {
        el.addEventListener('pointerdown', onDragStart);
        el.addEventListener('pointermove', onDragMove);
        el.addEventListener('pointerup', onDragEnd);
        el.addEventListener('pointercancel', onDragEnd);
    });

    // Triggers: event delegation so newly-rendered cards/rows stay wired up
    // First tap on an hour shows it in the line below; the line, or a second
    // tap, opens everything about it
    rail.addEventListener('click', (e) => {
        const btn = e.target.closest('.hour-btn');
        if (!btn) return;
        const i = Number(btn.dataset.hourIndex);
        if (i === pickedHourIndex()) { openDetail('hour', i, btn); return; }
        pickedHour = lastRender.data.hourly.time[i];
        renderPickedHour(true);
    });
    uiPickedHour.addEventListener('click', () => openDetail('hour', Number(uiPickedHour.dataset.hourIndex), uiPickedHour));

    // A day: on a phone it opens; on a computer it shows in the chart first and
    // opens with a second click (or "Details")
    uiForecastList.addEventListener('click', (e) => {
        if (e.target.closest('[data-past-retry]')) { ensurePastDaysLoaded(); renderForecast(); return; }
        const row = e.target.closest('.day-row');
        if (!row) return;
        const d = Number(row.dataset.dayIndex);
        if (!wideLayout.matches || d === pickedDayIndex()) { openDetail('day', d, row); return; }
        pickedDate = lastRender.data.daily.time[d];
        markPickedDay(true);
        renderDayChart(false);
    });
    uiForecastTabs.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn || btn.dataset.mode === forecastMode) return;
        forecastMode = btn.dataset.mode;
        if (forecastMode === 'past') ensurePastDaysLoaded();   // once per location; a failed one retries here
        if (forecastMode === 'past') renderPastDays(); else renderDaily();
        uiForecastList.scrollTop = 0;
        markForecastTab(true);
        markPickedDay(false);
        alignBars();
    });

    /* =====================================================================
       Search + autocomplete
       ===================================================================== */
    const dropdown = document.getElementById('search-dropdown');
    let suggestAbortController = null;
    let suggestDebounce = null;
    let dropdownResults = [];
    let highlightIndex = -1;

    const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => (
        { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));

    const fetchGeocode = async (query, signal) => {
        const searchUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=8`;
        const response = await fetch(searchUrl, { signal });
        if (!response.ok) throw new Error('Geocoding API failed.');
        const data = await response.json();
        return data.results || [];
    };

    // Point the combobox at the highlighted option, or at nothing
    const syncActiveDescendant = () => {
        if (highlightIndex >= 0 && highlightIndex < dropdownResults.length) {
            searchInput.setAttribute('aria-activedescendant', `search-option-${highlightIndex}`);
        } else {
            searchInput.removeAttribute('aria-activedescendant');
        }
    };

    const closeDropdown = () => {
        dropdown.classList.add('hidden');
        dropdown.innerHTML = '';
        dropdownResults = [];
        highlightIndex = -1;
        searchInput.setAttribute('aria-expanded', 'false');
        syncActiveDescendant();
    };

    const renderDropdown = () => {
        if (dropdownResults.length === 0) {
            dropdown.innerHTML = `<div class="search-option search-muted" style="cursor: default;">${TXT.noMatches}</div>`;
        } else {
            dropdown.innerHTML = dropdownResults.map((r, i) => {
                const region = [r.admin1, r.country].filter(Boolean).join(', ');
                return `
                    <button type="button" class="search-option" role="option" id="search-option-${i}"
                        data-index="${i}" aria-selected="${i === highlightIndex}">
                        <span style="font-weight: 500;">${escapeHtml(r.name)}</span>${region ? `<span class="search-muted">, ${escapeHtml(region)}</span>` : ''}
                    </button>
                `;
            }).join('');
        }
        dropdown.classList.remove('hidden');
        searchInput.setAttribute('aria-expanded', 'true');
        syncActiveDescendant();
    };

    const moveHighlight = (delta) => {
        if (dropdownResults.length === 0) return;
        highlightIndex = (highlightIndex + delta + dropdownResults.length) % dropdownResults.length;
        dropdown.querySelectorAll('.search-option').forEach((el, i) => {
            el.setAttribute('aria-selected', String(i === highlightIndex));
        });
        const active = dropdown.querySelector(`#search-option-${highlightIndex}`);
        if (active) active.scrollIntoView({ block: 'nearest' });
        syncActiveDescendant();
    };

    const selectResult = (result) => {
        closeDropdown();
        searchInput.value = result.name;
        searchInput.blur();
        fetchWeatherData(result.latitude, result.longitude, {
            name: result.name,
            country: result.country || result.admin1 || '',
        });
    };

    const suggest = async (query) => {
        if (suggestAbortController) suggestAbortController.abort();
        suggestAbortController = new AbortController();
        try {
            dropdownResults = await fetchGeocode(query, suggestAbortController.signal);
            highlightIndex = -1;
            renderDropdown();
        } catch (err) {
            if (err.name === 'AbortError') return;
            console.error(err);
            closeDropdown();
        }
    };

    const handleSearch = async () => {
        const query = searchInput.value.trim();
        if (!query) return;

        lastAction = handleSearch;
        clearTimeout(suggestDebounce);
        if (suggestAbortController) suggestAbortController.abort();
        suggestAbortController = new AbortController();

        try {
            const results = await fetchGeocode(query, suggestAbortController.signal);
            if (results.length === 0) {
                closeDropdown();
                showState('empty', TXT.notFoundMsg(query), TXT.notFoundTitle);
                return;
            }
            if (results.length === 1) {
                selectResult(results[0]);
                return;
            }
            dropdownResults = results;
            highlightIndex = 0;
            renderDropdown();
            searchInput.focus();
        } catch (err) {
            if (err.name === 'AbortError') return;
            console.error(err);
            closeDropdown();
            showState('error', TXT.searchErr);
        }
    };

    searchBtn.addEventListener('click', handleSearch);

    searchInput.addEventListener('input', () => {
        clearTimeout(suggestDebounce);
        const query = searchInput.value.trim();
        if (query.length < 2) { closeDropdown(); return; }
        suggestDebounce = setTimeout(() => suggest(query), 300);
    });

    searchInput.addEventListener('keydown', (e) => {
        const open = !dropdown.classList.contains('hidden');
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            if (open && dropdownResults.length > 0) {
                e.preventDefault();
                moveHighlight(e.key === 'ArrowDown' ? 1 : -1);
            }
        } else if (e.key === 'Enter') {
            if (open && highlightIndex >= 0 && dropdownResults[highlightIndex]) {
                selectResult(dropdownResults[highlightIndex]);
            } else {
                handleSearch();
            }
        } else if (e.key === 'Escape') {
            closeDropdown();
        }
    });

    dropdown.addEventListener('pointerdown', (e) => {
        const option = e.target.closest('.search-option');
        if (!option || option.dataset.index === undefined) return;
        e.preventDefault();
        selectResult(dropdownResults[Number(option.dataset.index)]);
    });

    document.addEventListener('pointerdown', (e) => {
        if (!e.target.closest('#search-dropdown') && e.target !== searchInput) closeDropdown();
    });

    errorRetry.addEventListener('click', () => { if (lastAction) lastAction(); });

    /* =====================================================================
       Geolocation on load → graceful fallback to empty state
       ===================================================================== */
    const reverseGeocode = async (lat, lon) => {
        try {
            const response = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
            if (!response.ok) return { name: TXT.yourLocation, country: '', country_code: '' };
            const data = await response.json();
            return {
                name: data.city || data.locality || TXT.yourLocation,
                country: data.countryName || '',
                country_code: data.countryCode || '',
            };
        } catch (error) {
            console.error('Reverse geocoding error:', error);
            return { name: TXT.yourLocation, country: '', country_code: '' };
        }
    };

    const locateAndFetch = () => {
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const lat = position.coords.latitude;
                    const lon = position.coords.longitude;
                    const loc = await reverseGeocode(lat, lon);
                    fetchWeatherData(lat, lon, { name: loc.name, country: loc.country });
                },
                (error) => {
                    console.warn('Geolocation denied or failed:', error);
                    showState('empty');
                },
                { timeout: 10000 }
            );
        } else {
            showState('empty');
        }
    };

    locateBtn.addEventListener('click', () => {
        showState('loading', TXT.loadingLocate);
        locateAndFetch();
    });

    // Initial paint
    takeMovedLocation();
    const savedLocation = readLastLocation();
    if (savedLocation) {
        showState('loading', TXT.loadingFetch);
        fetchWeatherData(savedLocation.lat, savedLocation.lon, { name: savedLocation.name, country: savedLocation.country });
    } else {
        showState('loading', TXT.loadingLocate);
        locateAndFetch();
    }
});
