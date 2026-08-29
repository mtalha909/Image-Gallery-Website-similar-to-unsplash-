const SKELETON_RATIOS = [
  '3 / 4', '4 / 3', '1 / 1', '2 / 3', '3 / 4', '16 / 10',
  '4 / 5', '3 / 4', '1 / 1', '4 / 3', '2 / 3', '5 / 4',
]

export function SkeletonGrid({ count = 12 }) {
  return (
    <div className="skeleton-grid" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="skeleton-card"
          style={{ aspectRatio: SKELETON_RATIOS[i % SKELETON_RATIOS.length] }}
        >
          <div className="skeleton-shimmer" />
        </div>
      ))}
    </div>
  )
}
