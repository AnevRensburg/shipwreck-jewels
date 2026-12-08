# Shipwreck Jewels

Pre-launch website for **Shipwreck Jewels**: waterproof, tarnish-free 18K gold PVD flower rings for South Africa. Plain HTML/CSS/JS, no build step, hosted free on GitHub Pages.

- **Live:** https://shipwreckjewels.co.za (also https://anevrensburg.github.io/shipwreck-jewels/)
- **Brand book (hidden, not linked from the site):** https://shipwreckjewels.co.za/brand.html. To show it again, uncomment the "Our Brand" line in `js/main.js`.
- **Domain:** shipwreckjewels.co.za (Hostinger, DNS points to GitHub Pages)

## Pages

| File | What |
|---|---|
| `index.html` | Home: intro, featured rings strip, statement, places, waitlist form |
| `rings.html` | The full collection (all rings) |
| `shipping.html` | Delivery options (PUDO, Paxi, Pargo, Courier Guy), ring care, FAQ |
| `brand.html` | Brand book, rendered from **`brand/brand.md`** |

## Everyday edits

- **Brand book:** edit `brand/brand.md` (on GitHub: open the file → pencil icon → *Commit changes*). New `## Heading` = new section in the side menu. The page's "Edit this brand book" button goes straight there.
- **Ring names and prices:** `js/products.js`, one line per ring: fill in `name` and `price` (rand). Empty name shows "Style NNN"; price 0 hides the price. `featured: true` puts it in the home-page strip. Delete a line to remove a ring.
- **Instagram/TikTok/Pinterest links, waitlist form:** `js/config.js`.
- **Hero video:** see the comment at the top of the hero in `index.html`.

Ring photos: `images/rings/ring-NNN.webp` (640px, made from `supplier-photos/edited/final/`, satin recoloured). Placeholders to replace before launch: ring names and prices; the social grid tiles; the logo; delivery prices/times (approximate, check with each courier); returns policy.

## Connect the waitlist (Google Form)

1. Create a Google Form with questions: *Email* (short answer, required), *First name*, *Ring*, *Area*. Turn on "Link to Sheets" under Responses.
2. ⋮ menu → **Get pre-filled link** → type `x` in every field → **Get link** → copy it.
3. The link contains `entry.123456789=x` parts, one per question, in order. Copy the numbers into `js/config.js` → `googleForm` (`email`, `name`, `ring`, `area`).
4. Set `action` to the form link with `/viewform...` replaced by `/formResponse`, e.g. `https://docs.google.com/forms/d/e/XXXX/formResponse`.
5. Commit. Sign-ups now land in the Google Sheet. Until this is set, the form shows a "sign-up opens soon" message.

## Run locally

```bash
python3 -m http.server 8090
```

Then open http://localhost:8090 (the brand page needs a server; opening the files directly won't load `brand.md`).

## Moving to shipwreckjewels.co.za later

Buy the domain, add a file `CNAME` containing `shipwreckjewels.co.za`, point the domain's DNS at GitHub Pages (A records `185.199.108.153`, `.109.153`, `.110.153`, `.111.153`), then tick *Enforce HTTPS* under Settings → Pages.
