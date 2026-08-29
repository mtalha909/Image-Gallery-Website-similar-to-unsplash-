import { Aperture } from './Icons.jsx'

export function ApertureSpinner({ size = 32, label = 'Loading' }) {
  return (
    <span className="aperture-spinner" role="status" aria-label={label}>
      <Aperture size={size} strokeWidth={1.5} />
    </span>
  )
}
