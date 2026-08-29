import { useCallback, useEffect, useRef, useState } from 'react'
import { Close, Chevron, Download, External, Heart } from './Icons.jsx'
import { ApertureSpinner } from './ApertureSpinner.jsx'
import { useDownload } from '../hooks/useDownload.js'
import { compact } from '../utils/attribution.js'


export function Lightbox({ photo, hasPrev, hasNext, onClose, onPrev, onNext }) {
  const [loaded, setLoaded] = useState(false)
  const { state: dl, download } = useDownload()
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const restoreFocusRef = useRef(null)

  useEffect(() => {
    setLoaded(false)
  }, [photo?.id])

  useEffect(() => {
    restoreFocusRef.current = document.activeElement
    closeRef.current?.focus()
    return () => {
      if (restoreFocusRef.current instanceof HTMLElement) {
        restoreFocusRef.current.focus()
      }
    }
  }, [])

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  const onKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight' && hasNext) onNext()
      else if (e.key === 'ArrowLeft' && hasPrev) onPrev()
      else if (e.key === 'Tab') trapFocus(e, dialogRef.current)
    },
    [onClose, onNext, onPrev, hasNext, hasPrev],
  )

  useEffect(() => {
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onKeyDown])

  if (!photo) return null

  const dlLabel =
    dl === 'working' ? 'Saving…' : dl === 'done' ? 'Saved' : dl === 'error' ? 'Try again' : 'Download'

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Photograph by ${photo.author.name}`}
      ref={dialogRef}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <button ref={closeRef} className="lightbox__close icon-btn" onClick={onClose} aria-label="Close viewer">
        <Close size={24} />
      </button>

      {hasPrev && (
        <button className="lightbox__nav lightbox__nav--prev icon-btn" onClick={onPrev} aria-label="Previous photograph">
          <Chevron dir="left" size={30} />
        </button>
      )}
      {hasNext && (
        <button className="lightbox__nav lightbox__nav--next icon-btn" onClick={onNext} aria-label="Next photograph">
          <Chevron dir="right" size={30} />
        </button>
      )}

      <figure className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
        <div
          className="lightbox__frame"
          style={{ backgroundColor: photo.color, aspectRatio: `${photo.width} / ${photo.height}` }}
        >
          {!loaded && (
            <span className="lightbox__loading">
              <ApertureSpinner size={34} label="Loading photograph" />
            </span>
          )}
          <img
            className={`lightbox__img${loaded ? ' is-loaded' : ''}`}
            src={photo.urls.regular}
            srcSet={`${photo.urls.regular} 1080w, ${photo.urls.full} 2400w`}
            sizes="90vw"
            alt={photo.alt}
            onLoad={() => setLoaded(true)}
          />
        </div>

        <figcaption className="lightbox__caption">
          <a className="credit credit--lg" href={photo.author.link} target="_blank" rel="noopener noreferrer">
            {photo.author.avatar ? (
              <img className="credit__avatar" src={photo.author.avatar} alt="" />
            ) : (
              <span className="credit__avatar credit__avatar--blank" aria-hidden="true" />
            )}
            <span className="credit__name">{photo.author.name}</span>
            <External size={14} className="credit__ext" />
          </a>

          <p className="lightbox__title">{photo.title}</p>

          <dl className="lightbox__meta">
            <div>
              <dt>Dimensions</dt>
              <dd>{photo.width} × {photo.height}</dd>
            </div>
            <div>
              <dt>Tone</dt>
              <dd>
                <span className="meta__chip" style={{ backgroundColor: photo.color }} aria-hidden="true" />
                {photo.color}
              </dd>
            </div>
            {photo.likes != null && (
              <div>
                <dt>Appreciations</dt>
                <dd className="meta__likes"><Heart size={13} /> {compact(photo.likes)}</dd>
              </div>
            )}
          </dl>

          {photo.tags.length > 0 && (
            <ul className="lightbox__tags">
              {photo.tags.map((t) => (
                <li key={t} className="tag">{t}</li>
              ))}
            </ul>
          )}

          <button type="button" className={`btn btn--amber is-${dl}`} onClick={() => download(photo)} disabled={dl === 'working'}>
            <Download size={18} /> {dlLabel}
          </button>
        </figcaption>
      </figure>
    </div>
  )
}

/** Keep Tab focus inside the dialog. */
function trapFocus(e, container) {
  if (!container) return
  const focusable = container.querySelectorAll(
    'button, a[href], input, [tabindex]:not([tabindex="-1"])',
  )
  if (focusable.length === 0) return
  const first = focusable[0]
  const last = focusable[focusable.length - 1]

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
}
