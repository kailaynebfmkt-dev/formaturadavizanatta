import { useEffect, useState } from 'react'
import { PHOTO } from '../lib/constants'

/**
 * Espera fontes e foto principal ficarem prontas (com limite de tempo)
 * para que a abertura nunca mostre texto trocando de fonte nem a foto "pulando".
 */
export default function useAssetsReady(maxWait = 2600) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let alive = true
    const done = () => alive && setReady(true)

    const fonts = document.fonts
      ? Promise.all([
          document.fonts.load('italic 400 24px "Cormorant Garamond Variable"'),
          document.fonts.load('600 24px "Cormorant Garamond Variable"'),
          document.fonts.load('400 24px "Pinyon Script"'),
          document.fonts.load('500 16px "Jost Variable"'),
        ]).catch(() => {})
      : Promise.resolve()

    const img = new Image()
    img.srcset = PHOTO.srcSet
    img.sizes = '(max-width: 600px) 80vw, 440px'
    img.src = PHOTO.src
    const photo = img.decode ? img.decode().catch(() => {}) : Promise.resolve()

    Promise.all([fonts, photo]).then(done)
    const t = setTimeout(done, maxWait)
    return () => {
      alive = false
      clearTimeout(t)
    }
  }, [maxWait])

  return ready
}
