/**
 * Placeholder library.
 *
 * The gallery is fully usable without an Unsplash API key. When no key is
 * present these images (served by Lorem Picsum) populate the grid so the
 * layout, search chips, downloads, and lightbox can all be explored.
 *
 * We do NOT invent photographer names here — that would be dishonest
 * attribution. Each card is credited plainly to "Lorem Picsum" and tagged as
 * a placeholder. Add a key (see README) to get real photos with real credits.
 */

const seedFor = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`

// Warm placeholder dominant-colors so cards glow before the image resolves.
const raw = [
  { seed: 'ridgeline', w: 1200, h: 1600, color: '#2f3a45', tags: ['mountains', 'minimal'], title: 'Ridgeline at first light' },
  { seed: 'atrium', w: 1600, h: 1100, color: '#3a2f28', tags: ['architecture', 'minimal'], title: 'Atrium, midday' },
  { seed: 'swell', w: 1400, h: 1400, color: '#1f3540', tags: ['ocean'], title: 'Swell' },
  { seed: 'quiet-portrait', w: 1100, h: 1500, color: '#43342b', tags: ['portrait'], title: 'Quiet, no. 4' },
  { seed: 'crosswalk', w: 1600, h: 1067, color: '#2a2622', tags: ['street', 'night'], title: 'Crosswalk, 11pm' },
  { seed: 'dune', w: 1500, h: 1000, color: '#4a3b2a', tags: ['minimal', 'mountains'], title: 'Dune study' },
  { seed: 'harbor-fog', w: 1200, h: 1500, color: '#2c343a', tags: ['ocean', 'film'], title: 'Harbor, fog' },
  { seed: 'stairwell', w: 1300, h: 1700, color: '#33291f', tags: ['architecture'], title: 'Stairwell spiral' },
  { seed: 'neon-alley', w: 1600, h: 1000, color: '#241f2b', tags: ['night', 'street'], title: 'Alley in neon' },
  { seed: 'saltflat', w: 1600, h: 1200, color: '#453a2c', tags: ['minimal', 'film'], title: 'Salt flat' },
  { seed: 'reader', w: 1200, h: 1600, color: '#3d312a', tags: ['portrait', 'film'], title: 'The reader' },
  { seed: 'pier', w: 1500, h: 1125, color: '#26313a', tags: ['ocean', 'minimal'], title: 'End of the pier' },
  { seed: 'facade', w: 1400, h: 1750, color: '#2e2822', tags: ['architecture', 'minimal'], title: 'Facade, raking light' },
  { seed: 'campfire', w: 1600, h: 1067, color: '#3f2c20', tags: ['night', 'mountains'], title: 'Camp, after dark' },
  { seed: 'market', w: 1300, h: 1300, color: '#38302a', tags: ['street'], title: 'Morning market' },
  { seed: 'fern', w: 1200, h: 1500, color: '#28322a', tags: ['minimal', 'film'], title: 'Fern, unfurling' },
]

export const DEMO_PHOTOS = raw.map((p, i) => ({
  id: `demo-${p.seed}`,
  index: i,
  width: p.w,
  height: p.h,
  color: p.color,
  alt: p.title,
  title: p.title,
  tags: p.tags,
  urls: {
    thumb: seedFor(p.seed, 400, Math.round((400 * p.h) / p.w)),
    small: seedFor(p.seed, 700, Math.round((700 * p.h) / p.w)),
    regular: seedFor(p.seed, 1080, Math.round((1080 * p.h) / p.w)),
    full: seedFor(p.seed, p.w, p.h),
  },
  downloadUrl: seedFor(p.seed, p.w, p.h),
  downloadLocation: null,
  likes: null,
  author: {
    name: 'Lorem Picsum',
    username: null,
    link: 'https://picsum.photos',
    avatar: null,
  },
  htmlLink: 'https://picsum.photos',
  isPlaceholder: true,
}))
