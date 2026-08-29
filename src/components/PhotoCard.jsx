import { useState } from 'react'
import { Download, External, Heart } from './Icons.jsx'
import { useDownload } from '../hooks/useDownload.js'
import { compact } from '../utils/attribution.js'


export function PhotoCard({ photo, colWidth, gap, onOpen }) {
  const [loaded, setLoaded] = useState(false)
  const { state: dl, download } = useDownload()

  const drawnHeight = colWidth > 0 ? (colWidth * photo.height) / photo.width : 0
  const span = Math.max(1, Math.round(drawnHeight + gap))

  const dlLabel =
    dl === 'working' ? 'Saving…' : dl === 'done' ? 'Saved' : dl === 'error' ? 'Failed' : 'Download'

  return (
    <article
      className="photo-card"
      style={{ gridRowEnd: `span ${span}` }}
    >
      <button
        type="button"
        className="photo-card__open"
        onClick={() => onOpen(photo)}
        aria-label={`Open “${photo.alt}”`}
        style={{ backgroundColor: photo.color, aspectRatio: `${photo.width} / ${photo.height}` }}
      >
        <img
          className={`photo-card__img${loaded ? ' is-loaded' : ''}`}
          src={photo.urls.small}
          srcSet={`${photo.urls.small} 640w, ${photo.urls.regular} 1280w`}
          sizes={colWidth > 0 ? `${Math.round(colWidth)}px` : '300px'}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
        />
      </button>

      <div className="photo-card__veil" aria-hidden={false}>
        <div className="photo-card__top">
          {photo.isPlaceholder && <span className="tag">Placeholder</span>}
          <button
            type="button"
            className={`icon-btn download-btn is-${dl}`}
            onClick={() => download(photo)}
            disabled={dl === 'working'}
            aria-label={`${dlLabel} “${photo.alt}”`}
            title={dlLabel}
          >
            <Download size={18} />
            <span className="download-btn__label">{dlLabel}</span>
          </button>
        </div>

        <div className="photo-card__bottom">
          <a
            className="credit"
            href={photo.author.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
          >
            {photo.author.avatar ? (
              <img className="credit__avatar" src={photo.author.avatar} alt="" loading="lazy" />
            ) : (
              <span className="credit__avatar credit__avatar--blank" aria-hidden="true" />
            )}
            <span className="credit__name">{photo.author.name}</span>
            <External size={13} className="credit__ext" />
          </a>

          <div className="meta">
            <span className="meta__dim">
              {photo.width} × {photo.height}
            </span>
            <span className="meta__chip" style={{ backgroundColor: photo.color }} aria-hidden="true" />
            <span className="meta__color">{photo.color}</span>
            {photo.likes != null && (
              <span className="meta__likes">
                <Heart size={12} /> {compact(photo.likes)}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
