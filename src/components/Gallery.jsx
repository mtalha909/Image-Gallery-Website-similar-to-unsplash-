import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { PhotoCard } from './PhotoCard.jsx'
import { ApertureSpinner } from './ApertureSpinner.jsx'

const TARGET_COL = 300 // preferred minimum column width, in px
const MAX_COLS = 6


export function Gallery({ photos, onOpen, status, canLoadMore, loadMore }) {
  const gridRef = useRef(null)
  const sentinelRef = useRef(null)
  const [layout, setLayout] = useState({ cols: 2, colWidth: 0, gap: 16 })

  
  useLayoutEffect(() => {
    const el = gridRef.current
    if (!el) return

    const measure = () => {
      const width = el.clientWidth
      const gap = parseFloat(getComputedStyle(el).columnGap) || 16
      const cols = Math.max(1, Math.min(MAX_COLS, Math.floor((width + gap) / (TARGET_COL + gap))))
      const colWidth = (width - gap * (cols - 1)) / cols
      setLayout({ cols, colWidth, gap })
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const onIntersect = useCallback(
    (entries) => {
      if (entries[0].isIntersecting && canLoadMore) loadMore()
    },
    [canLoadMore, loadMore],
  )

  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return
    const io = new IntersectionObserver(onIntersect, { rootMargin: '800px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [onIntersect])

  const loadingMore = status === 'loading' && photos.length > 0

  return (
    <>
      <div
        ref={gridRef}
        className="masonry"
        style={{ '--cols': layout.cols }}
      >
        {photos.map((photo) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            colWidth={layout.colWidth}
            gap={layout.gap}
            onOpen={onOpen}
          />
        ))}
      </div>

      <div ref={sentinelRef} className="sentinel" aria-hidden="true" />

      <div className="load-region">
        {loadingMore && (
          <div className="load-more-status">
            <ApertureSpinner size={26} label="Loading more" />
            <span>Developing more frames…</span>
          </div>
        )}
        {!loadingMore && canLoadMore && (
          <button type="button" className="btn btn--ghost" onClick={loadMore}>
            Load more
          </button>
        )}
      </div>
    </>
  )
}
