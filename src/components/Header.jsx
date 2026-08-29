import { Aperture } from './Icons.jsx'
import { SearchBar } from './SearchBar.jsx'

export function Header({ query, onQueryChange, condensed, isLive }) {
  return (
    <header className={`site-header${condensed ? ' is-condensed' : ''}`}>
      <a className="wordmark" href="/" aria-label="Aperture — home">
        <Aperture size={26} className="wordmark__mark" />
        <span className="wordmark__text">Aperture</span>
      </a>

      <div className="site-header__search">
        <SearchBar value={query} onChange={onQueryChange} variant="compact" placeholder="Search…" />
      </div>

      <span className={`mode-badge${isLive ? ' is-live' : ''}`} title={isLive ? 'Connected to Unsplash' : 'Showing placeholder images'}>
        <span className="mode-badge__dot" />
        {isLive ? 'Live' : 'Placeholder'}
      </span>
    </header>
  )
}
