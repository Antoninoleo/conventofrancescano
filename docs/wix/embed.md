# Embed the static site in Wix (Phase 1 — "embed ora")

This makes your **Wix URL show the new Convento Francescano design** while the repo
stays a valid Wix Git Integration repo (`wix dev` / `wix publish` keep working).

The static site (`site/`) is deployed to **GitHub Pages** by `.github/workflows/deploy.yml`.
It is a self-contained single-page app (hash routing `#/…`), so it lives inside **one
full-viewport iframe** on a Wix page. All internal navigation happens inside the iframe.

## 1. The snippet (paste into a Wix HTML widget)

```html
<iframe
  src="https://Antoninoleo.github.io/conventofrancescano/"
  title="Convento Francescano"
  style="display:block;width:100%;height:100vh;border:0;"
  allow="fullscreen"></iframe>
```

> The URL above is the GitHub Pages address for this repo
> (`https://<user>.github.io/conventofrancescano/`). If you point the site at a custom
> domain later, swap only the `src`.

## 2. Wix editor steps (you do this in the browser editor)

1. Open the site in the **Wix Editor** (or Editor X).
2. Go to the **Home** page (or create a dedicated page and set it as Home).
3. **Add → Embeds → Embed a website** (the HTML widget).
4. Paste the snippet above into the widget's code editor.
5. Size the widget to **full width** and place it at the very top of the page.
6. **Remove/hide** the page's existing content, header and footer so only the iframe shows
   (the iframe is `100vh`, i.e. it fills the viewport and scrolls internally).
7. Publish.

Result: visiting your Wix site URL shows the new design; the menu, hash routes, dialogs and
booking demo all work inside the iframe.

## 3. Caveats of the embed (why we migrate to native later)

- It is an **iframe**: the internal `#/…` routes are **not** real Wix pages, so per-page SEO,
  Wix Blog, Wix Forms, Wix Multilingual and the Amenitiz booking flow are not wired up yet.
- The page is marked `noindex` in `index.html` and the footer shows a "Website preview ·
  Illustrative imagery" note. **Before going live for real**, update both (see below).
- The iframe origin is GitHub Pages. If Wix ever blocks cross-origin framing, we switch the
  host to one where we control the headers (Netlify / Cloudflare Pages) — the snippet is the
  only thing that changes.

## 4. Before real production (Phase 2 — "nativo dopo")

- Replace illustrative imagery with licensed/authentic photos (Wix Media Manager).
- Wire the booking CTA to the real **Amenitiz** link and the contact form to **Wix Forms**.
- Add the Italian translation via **Wix Multilingual**, real **Wix Blog** posts, and legal pages.
- Then rebuild the pages natively following `page-map.json` + `design-tokens.json` and retire
  the iframe.
