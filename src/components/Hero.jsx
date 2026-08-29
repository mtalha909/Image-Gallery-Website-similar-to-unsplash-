import { SearchBar } from './SearchBar.jsx'

const COLLECTIONS = [
  'Mountains',
  'Architecture',
  'Ocean',
  'Portrait',
  'Street',
  'Minimal',
  'Night',
  'Film',
]

export function Hero({ query, onQueryChange, total, isLive }) {
  const activeCollection = query.trim().toLowerCase()

  return (
    <section className="hero">
      <p className="hero__eyebrow">
        {isLive ? 'Connected to Unsplash · 5M+ photographs' : 'Placeholder library · add a key to go live'}
      </p>

      <h1 className="hero__title">
        A working archive
        <br />
        of <em>light</em>.
      </h1>

      <p className="hero__lede">
        Search photography, study it up close and take the frames you love. Every image is
        credited to its maker.
      </p>

      <div className="hero__search">
        <SearchBar
          value={query}
          onChange={onQueryChange}
          variant="hero"
          autoFocus
          placeholder="Search mountains, portraits, quiet mornings…"
        />
      </div>

      <ul className="chips" aria-label="Browse collections">
        {COLLECTIONS.map((c) => {
          const active = activeCollection === c.toLowerCase()
          return (
            <li key={c}>
              <button
                type="button"
                className={`chip${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => onQueryChange(active ? '' : c)}
              >
                {c}
              </button>
            </li>
          )
        })}
      </ul>

      {total != null && total > 0 && query.trim() && (
        <p className="hero__count">
          <span className="mono">{total.toLocaleString()}</span> frames for “{query.trim()}”
        </p>
      )}
    </section>
  )
}
