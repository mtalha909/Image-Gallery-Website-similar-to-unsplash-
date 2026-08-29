import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchPhotos, hasUnsplashKey } from '../api/unsplash.js'
import { DEMO_PHOTOS } from '../data/demoPhotos.js'

/** Case-insensitive filter over the demo set by title/tag. */
function filterDemo(query) {
  const q = query.trim().toLowerCase()
  if (!q) return DEMO_PHOTOS
  return DEMO_PHOTOS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q)),
  )
}

/**
 * Core gallery data hook.
 *
 * Owns the photo list, loading/error state, and pagination. Re-runs whenever
 * the (debounced) query changes. Uses the live Unsplash API when a key is
 * configured, and the local placeholder set otherwise — the component tree
 * above doesn't need to know which.
 */
export function useGallery(query) {
  const [photos, setPhotos] = useState([])
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(null)
  const [total, setTotal] = useState(null)

  // Track the in-flight request so a stale response can't overwrite a newer one.
  const requestId = useRef(0)
  const controller = useRef(null)

  const load = useCallback(
    async (nextPage, { append }) => {
      // Placeholder mode: filter locally, no network, single page.
      if (!hasUnsplashKey) {
        const results = filterDemo(query)
        setPhotos(results)
        setTotal(results.length)
        setTotalPages(1)
        setStatus('success')
        setError(null)
        return
      }

      const id = ++requestId.current
      controller.current?.abort()
      controller.current = new AbortController()

      setStatus('loading')
      setError(null)

      try {
        const { photos: next, totalPages: tp, total: t } = await fetchPhotos({
          query,
          page: nextPage,
          perPage: 24,
          signal: controller.current.signal,
        })
        if (id !== requestId.current) return // superseded

        setPhotos((prev) => (append ? dedupe([...prev, ...next]) : next))
        setTotalPages(tp)
        setTotal(t)
        setStatus('success')
      } catch (err) {
        if (err.name === 'AbortError' || id !== requestId.current) return
        setError(err.message || 'Something went wrong.')
        setStatus('error')
      }
    },
    [query],
  )

  // New query -> reset to page 1 and fetch.
  useEffect(() => {
    setPage(1)
    load(1, { append: false })
    return () => controller.current?.abort()
  }, [load])

  const loadMore = useCallback(() => {
    if (status === 'loading') return
    if (totalPages != null && page >= totalPages) return
    const next = page + 1
    setPage(next)
    load(next, { append: true })
  }, [status, totalPages, page, load])

  const retry = useCallback(() => load(page, { append: false }), [load, page])

  const canLoadMore =
    hasUnsplashKey && status === 'success' && (totalPages == null || page < totalPages)

  return { photos, status, error, total, canLoadMore, loadMore, retry }
}

function dedupe(list) {
  const seen = new Set()
  return list.filter((p) => (seen.has(p.id) ? false : seen.add(p.id)))
}
