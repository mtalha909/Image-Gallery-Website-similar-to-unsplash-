import { useCallback, useState } from 'react'
import { triggerDownload } from '../api/unsplash.js'

/**
 * Handles the "save this photo" flow for a card or the lightbox.
 *
 * Registers the download with Unsplash (required by their guidelines), then
 * fetches the file as a blob and saves it with a clean filename. Falling back
 * to opening the file in a new tab if a blob download isn't possible (e.g.
 * CORS on the placeholder host).
 *
 * Returns a `state` you can reflect in the button: idle | working | done | error.
 */
export function useDownload() {
  const [state, setState] = useState('idle')

  const download = useCallback(async (photo) => {
    if (state === 'working') return
    setState('working')
    try {
      const fileUrl = await triggerDownload(photo)

      const filename = buildFilename(photo)
      try {
        const res = await fetch(fileUrl)
        if (!res.ok) throw new Error('fetch failed')
        const blob = await res.blob()
        saveBlob(blob, filename)
      } catch {
        // Blob path blocked (often CORS) — open the file directly instead.
        window.open(fileUrl, '_blank', 'noopener,noreferrer')
      }

      setState('done')
      setTimeout(() => setState('idle'), 2200)
    } catch {
      setState('error')
      setTimeout(() => setState('idle'), 2600)
    }
  }, [state])

  return { state, download }
}

function buildFilename(photo) {
  const who = photo.author?.username || photo.author?.name || 'aperture'
  const slug = who.toString().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return `aperture-${slug}-${photo.id}.jpg`
}

function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  // Give the browser a beat to start the download before revoking.
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
