# Note for Melissa: what changed, 30 November to 1 December

Hi Melissa,

Your combined version (`seo-combined`) is now on `main`, with the changes below added on top. Nothing is live yet: the live site is still the 10 November version.

## How it goes live

The Netlify site isn't connected to GitHub, so pushing to `main` doesn't change the live site. Joe is linking it in Netlify: Site configuration → Build & deploy → Link repository → `main`. After that, every push to `main` goes live within a few minutes. That means `main` should only get finished work; anything in progress goes on another branch first.

If the link isn't done yet and you deploy from your machine as before, pull first so you deploy the latest version:

```
git fetch && git checkout main && git pull
netlify deploy --build --prod
```

## What changed

**Tab icon:** Joe's E icon replaces the Next.js logo for the browser tab, the app icon and the Apple home screen (`src/app/favicon.ico`, `icon.png` and `apple-icon.png`).

**Guides (`/guides` and the six guide pages):**
- **Same design as the rest of the site:**
  - a photo beside each heading;
  - the guides shown as photo cards;
  - on each guide, an "On this page" list with a "Request a call" box beside the text;
  - "More guides" cards at the bottom;
  - the downloads section and the usual call band.
- **No new claims:** the guide text was cut back to what the live site already says. Wherever a guide had added a promise or a detail the site doesn't make, it now uses the site's own FAQ sentences instead. The content is in `src/app/guides-content.ts`.

**Home page:** "updated every season" stays (Joe's call).

**Explore page:**
- **More space at the top:** on computer screens, there's more room between the menu and the heading.
- **The six area write-ups are hidden for now:** only six of the twenty places had a write-up (Clifton, Camps Bay, Llandudno, Sea Point, Constantia, the Winelands), so the page read unevenly. In their place is the area guide download, plus a link to the written guides.
- **Later:** a short entry for every place, grouped by region. The code is kept as `areaChapters()` in `src/app/esie-server-content.ts`.

**The two guide PDFs:**
- **Every change in your note is in:**
  - six services;
  - the "brings experts together to work with you" wording;
  - twenty places, with the V&A Waterfront on its own.
- **Joe's further changes:**
  - step 3 is "Choose & connect";
  - specialists explain the costs;
  - an offer "could" complete in the new year; a bank's rate could differ from prime; banks "generally cap lending to non-residents at half the price", and whether you qualify is up to each bank;
  - "Images are illustrative".
- **New file names:**
  - `public/downloads/ESIE-Summer-Guide-2026-2027.pdf` (buying guide, 12 pages);
  - `public/downloads/ESIE-Summer-Area-Guide-2026-2027.pdf` (area guide, now 21 pages).
- **Home page download card:** updated to "Twenty places" and "21 pages".
- **Smaller files:** both have photos sized for screens (1.9 MB and 4.8 MB). The PDFs were edited by laying new text over the old pages, which left the old wording hidden underneath on a few pages, so that hidden text was removed too.

Your note for Joe about the PDFs is done, so it has been removed.

## Still open

- **Quotes:** the guides no longer promise a quote ("Choose & connect"; specialists explain costs). The website still says "Approach & quote", "We send a clear quote", "a transparent quote and regular updates", and the FAQ "we send a personalised quote". Joe is changing the website wording to match.
- **Old branches:** `seo-combined`, `seo-fixes` and `site-polish` are all included in `main` and can be deleted.
