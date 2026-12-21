# Architecture

## Sites

Kodeboom is one static site per language plus this hub, all on Cloudflare Pages:

- `kodeboom.pages.dev`: hub roadmap (this repo).
- `kodeboom-js.pages.dev`: JavaScript course (`HexDrifter0/kodeboom-js`).

Separate origins keep each course isolated (its own CSP, its own sandbox rules). They cannot share localStorage, so each course keeps its own progress and offers export/import.

## Hub

- `src/data.ts`: the single source of truth. `TIERS` (8 named difficulty levels) and `LANGS` (track, tier, round, status, how it runs, final project). `visible()` is the pure filter function.
- `src/main.ts`: renders tier rows with two columns (browser / external app). Filters rebuild the list inside `document.startViewTransition()` when available and motion is allowed, so each node (unique `view-transition-name`) glides to its new spot. Clicking a language opens a `<dialog>` with details.
- `src/theme.ts` + `src/theme.css`: the theme system shared by every Kodeboom site. Themes are only CSS variables on `html[data-theme]`. `public/theme-boot.js` is an external (CSP-safe) script that applies the saved theme before first paint. "system" is stored as the absence of a key and follows `prefers-color-scheme` live.
- All DOM is built with `textContent` / `createElement`; no `innerHTML`.

## Security headers

`public/_headers` sets a strict CSP with no `unsafe-*`, HSTS, nosniff, DENY framing, a tight Permissions-Policy and COOP/CORP. `test/headers.test.ts` fails CI if the CSP loosens.

## UI languages (i18n)

The UI speaks es, en, pt (Brazil), fr, de and it. Spanish is the source text.

- `src/i18n.ts` picks the language: `?lang=xx` in the URL, then the saved choice (`localStorage["kodeboom:lang"]`), then the browser language, then English. It is copied as-is into every course site.
- `public/theme-boot.js` sets `<html lang>` before first paint and hides the page for at most 1.5 s while the text is swapped, so there is no flash of Spanish.
- `src/locales/<id>.ts` holds one pack per language. Tests check that every pack has every key and the same `{placeholders}` as Spanish.
- Links between sites carry `?lang=`, so the choice follows the learner from the hub to a course.
- SEO: Spanish is the canonical URL; other languages are `?lang=xx`. `hreflang` alternates (plus `x-default`) are in the HTML, and `applyMeta` sets title, description, `og:locale` and canonical per language.

## Tests

`test/data.test.ts` checks tier order, data validity, round rules (max two per round, tier 7+ solo), filters, theme storage parsing and that every theme exists in both the boot script and the CSS.

## Adding a language

1. Build its site in its own repo, reusing the theme files.
2. In `src/data.ts`, set its `status: 'live'` and `url`.
3. The tests enforce that live languages have a `https://*.pages.dev/` URL.

## Pre-release security review

Backfilled on 2026-12-21 with DeepSeek (a different AI from the one that built it), against 12 points: secrets, headers/CSP, CORS, rate limits, upload limits, deps, debug off, private files, sandbox escape/input validation, XSS, storage/privacy, CI security.

Result: no FAIL. CI actions pinned to commit SHAs and `bun audit --audit-level=moderate` as hardening.
