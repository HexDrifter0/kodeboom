# Kodeboom

**Aprende a programar rompiendo cosas.** Roadmap gratis, sin cuentas, en español.

Live: https://kodeboom.pages.dev

Kodeboom is a free roadmap for learning to code by breaking code on purpose. Each language gets its own site where you break working code, read the real error explained "de colega a colega", then fix it and build a final project.

## What's here

This repo is the hub: the roadmap of every language, from ✨ Chispa (level 1) to 👹 Jefe final (level 8).

- **Two tracks:** 🌐 runs in the browser (nothing to install) and 💻 needs an external app (VS Code, Arduino IDE, compilers).
- **Animated filters:** track, difficulty tiers (multi-select) and "only available". The roadmap reflows with View Transitions, and skips the animation under `prefers-reduced-motion`.
- **Themes:** follow system (default), Papel, Noche, Menta, Matrix, Uva, Chicle, Océano. Saved in localStorage, applied before first paint, with smooth transitions.
- **Rounds:** languages ship two at a time from easiest to hardest; the hardest ones ship alone.

| Language | Site |
| --- | --- |
| JavaScript | https://kodeboom-js.pages.dev |

## Run it

```bash
bun install
bun run dev      # local server
bun run check    # typecheck + tests + build
```

## Security

Static site on Cloudflare Pages. Strict CSP (`default-src 'none'`, no inline scripts or styles, no `unsafe-*`), HSTS, `frame-ancestors 'none'`, no trackers, no cookies, no third-party requests. Fonts are self-hosted.

See [ARCHITECTURE.md](ARCHITECTURE.md). MIT licence. Made by [HexDrifter](https://hexdrifter.pages.dev).

## Languages

The site is available in Español, English, Português (BR), Français, Deutsch and Italiano. It picks your browser language and remembers your choice. Add `?lang=en` (or pt, fr, de, it) to any link to force one.
