import { useEffect, useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import MaskedWord from './MaskedWord.jsx'
import { SPLASH } from '../lib/motion.js'

const WORD = 'GILGAMESH'

/**
 * A tela de abertura: o contorno do nome sobe letra a letra (traço), a tinta laranja
 * "inunda" as letras da esquerda para a direita (inundação) e, por fim, a página de
 * tinta se abre em círculo revelando o site (abertura) — a mesma sequência de três
 * tempos do componente de referência (drawAt/floodAt/openAt), em CSS + Framer Motion.
 *
 * Chama `onDone` assim que a abertura termina, para o Hero começar sua própria revelação.
 */
export default function Splash({ onDone }) {
  const systemReduced = useReducedMotion()
  const [fontsReady, setFontsReady] = useState(false)
  const [dismissed, setDismissed] = useState(systemReduced)

  useEffect(() => {
    // Sem splash para quem pediu menos movimento: o hero já nasce no estado final.
    if (systemReduced) onDone?.()
  }, [systemReduced, onDone])

  useEffect(() => {
    if (systemReduced) return
    let active = true
    const timeout = setTimeout(() => active && setFontsReady(true), SPLASH.fontTimeout * 1000)

    document.fonts?.ready?.then(() => {
      if (active) {
        setFontsReady(true)
        clearTimeout(timeout)
      }
    })

    return () => {
      active = false
      clearTimeout(timeout)
    }
  }, [systemReduced])

  useEffect(() => {
    if (!fontsReady || systemReduced) return
    const dismiss = () => setDismissed(true)
    const autoTimer = setTimeout(dismiss, 2600)

    window.addEventListener('keydown', dismiss, { once: true })

    return () => {
      clearTimeout(autoTimer)
      window.removeEventListener('keydown', dismiss)
    }
  }, [fontsReady, systemReduced])

  return (
    <AnimatePresence onExitComplete={onDone}>
      {!dismissed && (
        <m.div
          className="splash"
          role="button"
          aria-label="Entrar no site"
          onClick={() => setDismissed(true)}
          initial={{ clipPath: 'circle(150% at 50% 100%)' }}
          exit={{ clipPath: 'circle(0% at 50% 100%)' }}
          transition={{ duration: SPLASH.openDuration, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="splash-mark">
            <span className="splash-outline" aria-hidden>
              {fontsReady && <MaskedWord text={WORD} delay={SPLASH.drawAt} />}
            </span>
            <m.span
              className="splash-flood"
              aria-hidden
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              animate={fontsReady ? { clipPath: 'inset(0 0% 0 0)' } : undefined}
              transition={{ delay: SPLASH.floodAt, duration: SPLASH.floodDuration, ease: [0.65, 0, 0.35, 1] }}
            >
              {WORD}
            </m.span>
          </div>
          <small className="mono">Photography • toque para entrar</small>
        </m.div>
      )}
    </AnimatePresence>
  )
}
