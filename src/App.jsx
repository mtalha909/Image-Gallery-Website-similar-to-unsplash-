import { useCallback, useEffect, useMemo, useState } from 'react'
import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { Gallery } from './components/Gallery.jsx'
import { SkeletonGrid } from './components/SkeletonGrid.jsx'
import { Lightbox } from './components/Lightbox.jsx'
import { EmptyState, ErrorState } from './components/States.jsx'
import { Footer } from './components/Footer.jsx'
import { useDebounce } from './hooks/useDebounce.js'
import { useGallery } from './hooks/useGallery.js'
import { hasUnsplashKey } from './api/unsplash.js'
import './App.css'

export default function App() {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 450)
  const { photos, status, error, total, canLoadMore, loadMore, retry } = useGallery(debouncedQuery)

  const [openIndex, setOpenIndex] = useState(-1)
  const [condensed, setCondensed] = useState(false)

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 260)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const openAt = useCallback((photo) => {
    const idx = photos.findIndex((p) => p.id === photo.id)
    setOpenIndex(idx)
  }, [photos])

  const close = useCallback(() => setOpenIndex(-1), [])
  const prev = useCallback(() => setOpenIndex((i) => Math.max(0, i - 1)), [])
  const next = useCallback(
    () => setOpenIndex((i) => Math.min(photos.length - 1, i + 1)),
    [photos.length],
  )

  const openPhoto = openIndex >= 0 ? photos[openIndex] : null

  const showInitialSkeleton = status === 'loading' && photos.length === 0
  const showEmpty = status === 'success' && photos.length === 0 && debouncedQuery.trim()
  const showError = status === 'error' && photos.length === 0

  const isLive = hasUnsplashKey

  const galleryBody = useMemo(() => {
    if (showInitialSkeleton) return <SkeletonGrid count={12} />
    if (showError) return <ErrorState message={error} onRetry={retry} />
    if (showEmpty) return <EmptyState query={debouncedQuery.trim()} onClear={() => setQuery('')} />
    return (
      <Gallery
        photos={photos}
        onOpen={openAt}
        status={status}
        canLoadMore={canLoadMore}
        loadMore={loadMore}
      />
    )
  }, [showInitialSkeleton, showError, showEmpty, error, retry, debouncedQuery, photos, openAt, status, canLoadMore, loadMore])

  return (
    <div className="app">
      <Header query={query} onQueryChange={setQuery} condensed={condensed} isLive={isLive} />

      <main id="main">
        <Hero query={query} onQueryChange={setQuery} total={total} isLive={isLive} />

        {!isLive && (
          <div className="notice" role="note">
            <strong>Placeholder mode.</strong> You’re seeing stand-in images so everything works
            right away. Add a free Unsplash access key (see the README) to search millions of real
            photographs with full attribution.
          </div>
        )}

        <section className="gallery-section" aria-label="Photographs">
          {galleryBody}
        </section>
      </main>

      <Footer isLive={isLive} />

      {openPhoto && (
        <Lightbox
          photo={openPhoto}
          hasPrev={openIndex > 0}
          hasNext={openIndex < photos.length - 1}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </div>
  )
}
