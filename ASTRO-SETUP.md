# SendWise Help Centre: Astro (Starlight) project setup

This file tells you how to build the SendWise merchant documentation site with **Astro + Starlight**, Astro's documentation theme. The page content is ready in [`pages/`](pages/): every `.mdx` file there is one documentation page. In this repo they are already in `src/content/docs/`.

The site is for **merchants** (Shopify store owners and their staff) who use the SendWise app. Keep the language plain and the layout simple.

---

## 1. Create the project

Requirements: Node.js 20 or newer (LTS), npm.

```bash
npm create astro@latest sendwise-docs -- --template starlight
cd sendwise-docs
npm install
npm run dev        # http://localhost:4321
```

**Tested with Astro 7.3 and `@astrojs/starlight` 0.43**: these pages and the config below build without errors on those versions (50 pages). If a later version renames a config key, follow the current Starlight docs at https://starlight.astro.build and keep the same intent.

---

## 2. Folder structure

```
sendwise-docs/
├── astro.config.mjs
├── package.json
├── scripts/
│   └── check-screenshots.mjs     # lists screenshot slots still empty (section 6)
├── public/
│   └── favicon.svg
└── src/
    ├── assets/
    │   ├── logo.svg               # SendWise logo [PLACEHOLDER]
    │   └── screenshots/           # app screenshots, named <id>.png (section 5)
    ├── components/
    │   ├── Screenshot.astro       # screenshot slot (section 5)
    │   └── Note.astro             # optional, if you prefer it to Starlight's <Aside>
    ├── content/
    │   └── docs/                  # copy everything from merchant-docs/pages/ here
    ├── content.config.ts
    └── styles/
        └── custom.css             # brand colours (section 4)
```

Copy the pages:

```bash
cp -r ../whatsapp-updater/docs/merchant-docs/pages/* src/content/docs/
```

Keep the folder names. They become the URLs, for example `src/content/docs/automations/order-updates.mdx` becomes `/automations/order-updates/`.

---

## 3. `astro.config.mjs`

```js
// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  site: "https://help.sendwise.example", // [PLACEHOLDER] final docs URL
  integrations: [
    starlight({
      title: "SendWise Help Centre",
      description: "How to use SendWise: WhatsApp automations, campaigns, AI replies and analytics for Shopify.",
      logo: { src: "./src/assets/logo.svg", replacesTitle: false },
      favicon: "/favicon.svg",
      customCss: ["./src/styles/custom.css"],
      lastUpdated: true,
      pagination: true,
      editLink: undefined, // internal docs: no public "edit this page" link
      social: [
        // [PLACEHOLDER] links
        { icon: "external", label: "SendWise website", href: "https://www.sendwise.example" },
        { icon: "email", label: "Email support", href: "mailto:support@sendwise.example" },
      ],
      sidebar: [
        { label: "Start here", items: [{ autogenerate: { directory: "getting-started" } }] },
        { label: "Automations", items: [{ autogenerate: { directory: "automations" } }] },
        { label: "Templates", items: [{ autogenerate: { directory: "templates" } }] },
        { label: "Campaigns", items: [{ autogenerate: { directory: "campaigns" } }] },
        { label: "Inbox & AI assistant", items: [{ autogenerate: { directory: "inbox-ai" } }] },
        { label: "Copilot", items: [{ autogenerate: { directory: "copilot" } }] },
        { label: "Contacts & consent", items: [{ autogenerate: { directory: "contacts" } }] },
        { label: "Results & costs", items: [{ autogenerate: { directory: "results" } }] },
        { label: "Your storefront", items: [{ autogenerate: { directory: "storefront" } }] },
        { label: "Account, billing & privacy", items: [{ autogenerate: { directory: "account" } }] },
        { label: "Help", items: [{ autogenerate: { directory: "help" } }] },
      ],
    }),
  ],
});
```

Sidebar order inside each group comes from `sidebar.order` in each page's frontmatter (already set in the pages).


### `src/content.config.ts`

Use the default Starlight file the template creates (it uses `docsLoader()` and `docsSchema()`). No changes needed.

---

## 4. Branding (`src/styles/custom.css`)

Use the same colours as the SendWise website (see `docs/website-brief.md`, section 2.2).

```css
:root {
  --sl-color-accent-low: #ccfbf1;
  --sl-color-accent: #0f766e;
  --sl-color-accent-high: #115e59;
  --sl-font: "Inter", system-ui, sans-serif;
}
:root[data-theme="dark"] {
  --sl-color-accent-low: #134e4a;
  --sl-color-accent: #2dd4bf;
  --sl-color-accent-high: #ccfbf1;
}

/* Screenshot slot (section 5) */
.shot-slot {
  border: 2px dashed var(--sl-color-accent);
  border-radius: 12px;
  background: var(--sl-color-accent-low);
  padding: 1rem 1.25rem;
  margin: 1.5rem 0;
  font-size: 0.9rem;
}
.shot-slot strong { display: block; margin-bottom: 0.25rem; }
.shot-slot code { font-size: 0.85em; }
figure.shot { margin: 1.5rem 0; }
figure.shot img { border: 1px solid var(--sl-color-gray-5); border-radius: 10px; }
figure.shot figcaption { font-size: 0.85rem; color: var(--sl-color-gray-3); margin-top: 0.5rem; }
```

Load Inter from Google Fonts or self-host it (`@fontsource/inter`).

---

## 5. Screenshot slots (developer mode)

Pages contain screenshot slots like this:

```mdx
import Screenshot from "../../../components/Screenshot.astro";

<Screenshot
  id="home-setup-guide"
  alt="The SendWise Home page with the setup guide checklist"
  hint="Home page, new store: setup guide expanded with 1 of 4 steps done"
/>
```

How a slot behaves:

| Situation | What appears |
|---|---|
| `src/assets/screenshots/home-setup-guide.png` exists | The screenshot, optimised by Astro, with its caption |
| No image, **developer mode** (`npm run dev`) | A dashed box: "Screenshot needed: `home-setup-guide`" with the hint, so you know what to capture |
| No image, **production build** (`npm run build`) | Nothing. The page reads fine without it. |
| No image, preview build with `PUBLIC_SHOW_SCREENSHOT_SLOTS=true` | The dashed box, for reviewing which screenshots are missing |

To add a screenshot: save it as `src/assets/screenshots/<id>.png` (or `.jpg`, `.webp`). The `id` must match the slot. Nothing else changes.

### `src/components/Screenshot.astro`

```astro
---
import { Image } from "astro:assets";
import type { ImageMetadata } from "astro";

interface Props {
  /** File name in src/assets/screenshots without extension, e.g. "home-setup-guide". */
  id: string;
  /** What the screenshot shows, for screen readers. */
  alt: string;
  /** Shown under the image. */
  caption?: string;
  /** Developer note: what to capture. Only shown in the empty slot. */
  hint?: string;
}

const { id, alt, caption, hint } = Astro.props;

const files = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/screenshots/*.{png,jpg,jpeg,webp}",
);
const path = Object.keys(files).find(
  (p) => p.split("/").pop()?.replace(/\.[^.]+$/, "") === id,
);
const image = path ? (await files[path]()).default : null;

const showSlot =
  !image && (import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_SCREENSHOT_SLOTS === "true");
---

{image && (
  <figure class="shot">
    <Image src={image} alt={alt} widths={[640, 960, 1280]} sizes="(max-width: 800px) 100vw, 800px" />
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
)}

{showSlot && (
  <div class="shot-slot" role="note">
    <strong>📷 Screenshot needed: <code>{id}</code></strong>
    {hint && <span>{hint}</span>}
    <br />
    <small>Save it as <code>src/assets/screenshots/{id}.png</code>. Only visible in developer mode.</small>
  </div>
)}
```

### Taking screenshots
- Use a test store with sample data (fictional names; never real customer phone numbers or names).
- Capture the embedded app inside Shopify admin at 1440 px wide, browser zoom 100%, light mode.
- Crop to the relevant part of the page; blur any real phone numbers, emails or tokens.
- PNG for UI, keep each under ~400 KB (Astro optimises further).
- For WhatsApp chat screenshots, use a test phone; blur the phone's status bar.

---

## 6. List missing screenshots: `scripts/check-screenshots.mjs`

```js
// Lists every <Screenshot id="..."> in the docs and whether its image exists.
// Run: node scripts/check-screenshots.mjs
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const docs = "src/content/docs";
const shots = "src/assets/screenshots";
const have = new Set(
  existsSync(shots) ? readdirSync(shots).map((f) => f.replace(extname(f), "")) : [],
);

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".mdx") ? [p] : [];
  });

let missing = 0;
for (const file of walk(docs)) {
  for (const [tag] of readFileSync(file, "utf8").matchAll(/<Screenshot\b[\s\S]*?\/>/g)) {
    const id = tag.match(/\bid="([^"]+)"/)?.[1];
    const hint = tag.match(/\bhint="([^"]*)"/)?.[1];
    if (!id) continue;
    const ok = have.has(id);
    if (!ok) missing += 1;
    console.log(`${ok ? "✓" : "✗"} ${id.padEnd(30)} ${file}${!ok && hint ? `\n    ${hint}` : ""}`);
  }
}
console.log(`\n${missing} screenshot(s) missing.`);
```

Add to `package.json`:

```json
"scripts": {
  "dev": "astro dev",
  "build": "astro build",
  "preview": "astro preview",
  "shots": "node scripts/check-screenshots.mjs"
}
```

---

## 7. Writing rules for new or edited pages

- Write for a store owner, not a developer. Short sentences. "You" for the merchant, "your customer" for the shopper.
- Use the **exact labels** from the app in bold: click **Connect WhatsApp**.
- One task per page where possible. Start with what the feature does, then steps, then "Good to know".
- Use Starlight asides for notes: `:::note`, `:::tip`, `:::caution`, `:::danger`.
- Don't promise features that aren't released. Upcoming features are not documented here.
- Never put real customer data in examples. Use the sample names in the pages (Jamie, Sofia, Northwind Apparel).
- Every page needs frontmatter: `title`, `description`, `sidebar.order`.
- **MDX treats `{` and `}` as code.** Always write template blanks in backticks (`` `{{1}}` ``), and write placeholders in plain text as `[name]`, not `{name}`. A stray brace fails the whole build.
- For notes to yourself inside a page, use an MDX comment: `{/* … */}`. It doesn't appear on the site.

---

## 8. Search, build and deploy

- Search: Starlight's built-in Pagefind search works after `npm run build`. Nothing to configure.
- Build: `npm run build` creates `dist/`, a static site.
- Deploy to any static host (Netlify, Vercel, Cloudflare Pages, S3 + CloudFront). Point `help.sendwise.example` **[PLACEHOLDER]** at it and set `site` in `astro.config.mjs`.
- Link to the help centre from the SendWise app (for example a "Help" link in the app's nav) and from the marketing website footer.

---

## 9. Placeholders to replace

| Placeholder | Where |
|---|---|
| `help.sendwise.example` | `astro.config.mjs` `site`, links in pages |
| `support@sendwise.example` | `astro.config.mjs`, `help/contact-support.mdx` |
| Logo and favicon | `src/assets/logo.svg`, `public/favicon.svg` |
| Plan names and prices | `account/plans-and-billing.mdx` (billing isn't live in the app yet) |

All placeholder contact details are fictional (`.example` domain).
