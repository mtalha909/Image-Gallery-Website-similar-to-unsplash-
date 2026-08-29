import { useEffect, useRef } from 'react'
import { Search, Close } from './Icons.jsx'

/**
 * Controlled search field. `variant` switches between the large hero input
 * and the compact one that lives in the sticky header on scroll.
 */
export function SearchBar({
  value,
  onChange,
  variant = 'hero',
  autoFocus = false,
  placeholder = 'Search photographs…',
}) {
  const inputRef = useRef(null)

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus()
  }, [autoFocus])

  return (
    <form
      className={`search search--${variant}`}
      role="search"
      onSubmit={(e) => e.preventDefault()}
    >
      <span className="search__icon" aria-hidden="true">
        <Search size={variant === 'hero' ? 22 : 18} />
      </span>

      <input
        ref={inputRef}
        className="search__input"
        type="search"
        inputMode="search"
        autoComplete="off"
        spellCheck="false"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search photographs"
      />

      {value && (
        <button
          type="button"
          className="search__clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <Close size={variant === 'hero' ? 18 : 16} strokeWidth={2} />
        </button>
      )}
    </form>
  )
}
