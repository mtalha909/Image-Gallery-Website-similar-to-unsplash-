import { Aperture } from './Icons.jsx'

export function Footer({ isLive }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__brand">
        <Aperture size={22} />
        <span>Aperture</span>
      </div>

      <p className="site-footer__note">
        Photographs {isLive ? 'from' : 'will be served by'}{' '}
        <a href="https://unsplash.com/?utm_source=aperture_gallery&utm_medium=referral" target="_blank" rel="noopener noreferrer">
          Unsplash
        </a>
        {isLive ? ', credited to their makers.' : ' once an access key is added. '}
        {!isLive && 'Placeholder images by '}
        {!isLive && (
          <a href="https://picsum.photos" target="_blank" rel="noopener noreferrer">
            Lorem Picsum
          </a>
        )}
        {!isLive && '.'}
      </p>

      <p className="site-footer__meta mono">Built with React · CSS Grid · Vite</p>
    </footer>
  )
}
