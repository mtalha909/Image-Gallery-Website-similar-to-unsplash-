import { Aperture, Search } from './Icons.jsx'

/** Shown when a search returns nothing. Offers a way back, not a dead end. */
export function EmptyState({ query, onClear }) {
  return (
    <div className="state">
      <Aperture size={44} strokeWidth={1.2} className="state__glyph" />
      <h2 className="state__title">No frames for “{query}”</h2>
      <p className="state__body">
        Nothing in the archive matches that yet. Try a broader term, or explore one of the
        collections above.
      </p>
      <button type="button" className="btn btn--ghost" onClick={onClear}>
        <Search size={16} /> Clear search
      </button>
    </div>
  )
}

/** Shown when a request fails. Names what happened and offers a retry. */
export function ErrorState({ message, onRetry }) {
  return (
    <div className="state">
      <Aperture size={44} strokeWidth={1.2} className="state__glyph state__glyph--error" />
      <h2 className="state__title">The darkroom went quiet</h2>
      <p className="state__body">{message}</p>
      <button type="button" className="btn btn--ghost" onClick={onRetry}>
        Try again
      </button>
    </div>
  )
}
