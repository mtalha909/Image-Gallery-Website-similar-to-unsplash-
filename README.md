# Aperture

**A grid-based image gallery with live search — a working archive of light.**

Search photography from Unsplash, study each frame up close in a lightbox, and
download the ones you love. Built with React + Vite, a hand-written CSS Grid
masonry, and a warm "gallery-under-spotlight" visual identity.

![Aperture](https://img.shields.io/badge/React-18-000?logo=react) ![Vite](https://img.shields.io/badge/Vite-5-000?logo=vite)

---

## Features

- **Live Unsplash search** — debounced queries hit `/search/photos`; the opening
  view uses the curated editorial feed so the grid never starts empty.
- **True CSS Grid masonry** — column count and width are measured with a
  `ResizeObserver`; each print's row span is derived from its real aspect ratio,
  so images pack tightly and are never distorted.
- **Download button on every photo** *(the challenge)* — registers the download
  with Unsplash (per their API terms), then saves the full-resolution file.
- **Lightbox** — open any frame full-screen with keyboard navigation
  (`←` `→` `Esc`), focus trapping, and its full credit + metadata.
- **Infinite scroll** — the next page loads automatically as you approach the
  bottom, with a manual *Load more* fallback.
- **Runs with zero setup** — no API key? The gallery opens in a clearly-labeled
  placeholder mode so every feature is explorable immediately.
- **Accessible & responsive** — visible focus rings, reduced-motion support,
  and a layout that reflows from six columns down to one.

## Key concepts demonstrated

| Concept | Where to look |
| --- | --- |
| Data fetching with `useEffect` | [`src/hooks/useGallery.js`](src/hooks/useGallery.js) |
| CSS Grid masonry layout | [`.masonry` in `src/App.css`](src/App.css) + [`Gallery.jsx`](src/components/Gallery.jsx) |
| Handling search input (debounce + abort) | [`useDebounce.js`](src/hooks/useDebounce.js), [`useGallery.js`](src/hooks/useGallery.js) |
| Download flow | [`useDownload.js`](src/hooks/useDownload.js) |

---

## Getting started

```bash
npm install
npm run dev
```

Open the URL Vite prints (default http://localhost:5173). It works right away in
placeholder mode.

## Connecting the Unsplash API (for live search)

1. Create a free developer account at **https://unsplash.com/developers**
2. Click **New Application**, accept the terms, and give it a name.
3. From the app page, copy the **Access Key**.
4. In the project root, copy `.env.example` to `.env` and paste your key:

   ```bash
   VITE_UNSPLASH_ACCESS_KEY=your_access_key_here
   ```

5. Restart the dev server. The badge in the header flips from **Placeholder** to
   **Live**, and search now queries millions of real photographs.

> Unsplash's free "demo" tier allows **50 requests/hour**. If search stops
> returning results, you've likely hit that limit — it resets each hour.

## Available scripts

| Script | Does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Project structure

```
src/
├─ api/unsplash.js        # API client + normalizer + download tracking
├─ data/demoPhotos.js     # labeled placeholder set (no live key needed)
├─ hooks/
│  ├─ useGallery.js       # fetching, pagination, demo fallback (useEffect)
│  ├─ useDebounce.js      # debounced search input
│  └─ useDownload.js      # register + save file
├─ components/
│  ├─ Header · Hero · SearchBar · Gallery · PhotoCard
│  ├─ Lightbox · SkeletonGrid · States · Footer · Icons
│  └─ ApertureSpinner
├─ App.jsx                # composition + view state
├─ App.css                # component styles
└─ index.css              # design tokens, reset, film-grain background
```

## Attribution

Photographs are provided by [Unsplash](https://unsplash.com) and credited to
their photographers, with UTM referral links back to Unsplash as required by the
[API guidelines](https://help.unsplash.com/en/articles/2511315-guideline-attribution).
Placeholder images are served by [Lorem Picsum](https://picsum.photos).

## Design notes

The look is called **Aperture**: a warm-charcoal gallery where each photo is a
framed print lit from above. The camera iris is the recurring motif — it's the
logo and the loading spinner. Type pairs **Fraunces** (display), **Hanken
Grotesk** (UI), and **Space Mono** (the technical metadata line). The accent is a
deliberate golden "safelight amber," chosen to sit apart from the usual defaults.
