/**
 * Unsplash requires that every photographer credit and every link back to
 * unsplash.com carries UTM params identifying the referring app. This keeps
 * the gallery compliant with their API guidelines.
 * https://help.unsplash.com/en/articles/2511315-guideline-attribution
 */
export const APP_NAME = 'aperture_gallery'

export function withUtm(url) {
  if (!url) return url
  const join = url.includes('?') ? '&' : '?'
  return `${url}${join}utm_source=${APP_NAME}&utm_medium=referral`
}

/** Compact number for like counts: 1200 -> "1.2k". */
export function compact(n) {
  if (n == null) return null
  if (n < 1000) return String(n)
  if (n < 1_000_000) return `${(n / 1000).toFixed(n < 10_000 ? 1 : 0)}k`
  return `${(n / 1_000_000).toFixed(1)}m`
}
