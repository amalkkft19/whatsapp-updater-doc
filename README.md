# SendWise Help Centre

Merchant documentation site for SendWise, built with [Astro](https://astro.build) + [Starlight](https://starlight.astro.build).
Pages live in [`src/content/docs/`](src/content/docs/). The original setup spec (branding, screenshot rules, writing rules) is in [`ASTRO-SETUP.md`](ASTRO-SETUP.md).

## Commands

Requires Node.js 20+.

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at http://localhost:4321 (shows empty screenshot slots) |
| `npm run build` | Static site in `dist/`, with Pagefind search |
| `npm run preview` | Serve the built site locally |
| `npm run shots` | List screenshot slots and which images are still missing |

To review missing screenshots in a production-like build:
`PUBLIC_SHOW_SCREENSHOT_SLOTS=true npm run build`

## Layout

```
astro.config.mjs              site config, sidebar groups
scripts/check-screenshots.mjs missing-screenshot report
public/favicon.svg            [PLACEHOLDER]
src/assets/logo.svg           [PLACEHOLDER]
src/assets/screenshots/       app screenshots, named <id>.png
src/components/Screenshot.astro
src/content/docs/             one .mdx file per page; folder = URL
src/styles/custom.css         brand colours
```

## Adding a screenshot

Save it as `src/assets/screenshots/<id>.png` (or `.jpg` / `.webp`), where `<id>` matches the `<Screenshot id="...">` in the page. Run `npm run shots` to see what's left.

## Placeholders to replace before launch

| Placeholder | Where |
|---|---|
| `help.sendwise.example` | `astro.config.mjs` `site`, links in pages |
| `support@sendwise.example` | `astro.config.mjs`, `src/content/docs/help/contact-support.mdx` |
| Logo and favicon | `src/assets/logo.svg`, `public/favicon.svg` |
| Plan names and prices | `src/content/docs/account/plans-and-billing.mdx` |

See section 7 of `ASTRO-SETUP.md` for writing rules (MDX braces, frontmatter, tone).
