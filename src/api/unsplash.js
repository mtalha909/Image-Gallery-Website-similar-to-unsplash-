import { withUtm } from '../utils/attribution.js'

/**
 * Unsplash API client.
 *
 * Reads the access key from Vite's env (VITE_UNSPLASH_ACCESS_KEY). If the key
 * is absent, `hasUnsplashKey` is false and the app falls back to the labeled
 * placeholder library instead of calling the network.
 */

const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY?.trim()
export const hasUnsplashKey = Boolean(ACCESS_KEY)

const API = 'https://api.unsplash.com'

/** Normalize an Unsplash photo object into the shape the UI expects. */
function normalize(photo) {
  return {
    id: photo.id,
    width: photo.width,
    height: photo.height,
    color: photo.color || '#1f1a14',
    alt: photo.alt_description || photo.description || 'Untitled photograph',
    title: photo.description || photo.alt_description || 'Untitled',
    tags: (photo.tags || []).map((t) => t.title).filter(Boolean).slice(0, 4),
    urls: {
      thumb: photo.urls.thumb,
      small: photo.urls.small,
      regular: photo.urls.regular,
      full: photo.urls.full,
    },
    // For the download button we prefer the full-res file...
    downloadUrl: photo.urls.full,
    // ...but must ping this endpoint to credit the download (API guideline).
    downloadLocation: photo.links?.download_location || null,
    likes: photo.likes ?? null,
    author: {
      name: photo.user?.name || 'Unknown',
      username: photo.user?.username || null,
      link: withUtm(photo.user?.links?.html),
      avatar: photo.user?.profile_image?.small || null,
    },
    htmlLink: withUtm(photo.links?.html),
    isPlaceholder: false,
  }
}

async function request(path, { signal } = {}) {
  const res = await fetch(`${API}${path}`, {
    signal,
    headers: {
      Authorization: `Client-ID ${ACCESS_KEY}`,
      'Accept-Version': 'v1',
    },
  })

  if (res.status === 401) {
    throw new Error('Unsplash rejected the access key (401). Check VITE_UNSPLASH_ACCESS_KEY.')
  }
  if (res.status === 403) {
    // Almost always the hourly rate limit on demo apps (50 req/hr).
    throw new Error('Unsplash rate limit reached. Try again in a little while.')
  }
  if (!res.ok) {
    throw new Error(`Unsplash request failed (${res.status}).`)
  }
  return res.json()
}

/**
 * Fetch a page of photos. With a query, uses /search/photos; without one,
 * uses the curated /photos feed so the grid opens on something beautiful.
 */
export async function fetchPhotos({ query, page = 1, perPage = 24, signal } = {}) {
  const q = query?.trim()

  if (q) {
    const params = new URLSearchParams({
      query: q,
      page: String(page),
      per_page: String(perPage),
      content_filter: 'high',
    })
    const data = await request(`/search/photos?${params}`, { signal })
    return {
      photos: (data.results || []).map(normalize),
      totalPages: data.total_pages ?? 1,
      total: data.total ?? data.results?.length ?? 0,
    }
  }

  const params = new URLSearchParams({
    page: String(page),
    per_page: String(perPage),
    order_by: 'popular',
  })
  const data = await request(`/photos?${params}`, { signal })
  return {
    photos: (data || []).map(normalize),
    totalPages: null, // the feed is effectively endless
    total: null,
  }
}

/**
 * Register a download with Unsplash and return the direct file URL.
 * Required by the API guidelines whenever a user downloads a photo.
 */
export async function triggerDownload(photo) {
  if (photo.isPlaceholder || !photo.downloadLocation) {
    return photo.downloadUrl
  }
  try {
    const data = await request(
      `${photo.downloadLocation.replace(API, '')}`,
    )
    return data?.url || photo.downloadUrl
  } catch {
    // If the tracking ping fails, still let the user download the file.
    return photo.downloadUrl
  }
}
