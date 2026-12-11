import { useEffect, useRef } from 'react'
import { m, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react'
import MaskedWord from './MaskedWord.jsx'
import { DEPTH, MEDIA, REVEAL_DELAYS, reveal } from '../lib/motion.js'

const NAME = 'GILGAMESH'
const DEPTH_SPRING = { stiffness: 260, damping: 28, mass: 0.6 }

export default function Hero({ settings, firstPhoto, started, onOpenAlbum }) {
  const reduceMotion = useReducedMotion()
  const heroRef = useRef(null)
  const pointer = useMotionValue(0) // -0.5 .. 0.5 através da largura do hero

  const smooth = useSpring(pointer, DEPTH_SPRING)
  const wordX = useTransform(smooth, v => v * DEPTH.word)
  const portraitX = useTransform(smooth, v => v * DEPTH.portrait)

  useEffect(() => {
    const fine = window.matchMedia(MEDIA.finePointer)
    const wide = window.matchMedia(MEDIA.composition)
    const hero = heroRef.current

    if (!hero) return

    const move = event => {
      if (!fine.matches || !wide.matches || reduceMotion) return
      const rect = hero.getBoundingClientRect()
      pointer.set((event.clientX - rect.left) / rect.width - 0.5)
    }
    const leave = () => pointer.set(0)

    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', leave)

    return () => {
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', leave)
    }
  }, [pointer, reduceMotion])

  const region = (settings.region || 'Brasil').toUpperCase() + ' — 001'
  const portraitSrc = settings.portrait || '/portrait.webp'

  return (
    <section className="hero" id="inicio" ref={heroRef}>
      <m.div
        className="mono kicker"
        initial={{ opacity: 0, y: 12 }}
        animate={started ? { opacity: 1, y: 0 } : undefined}
        transition={reveal(reduceMotion, REVEAL_DELAYS.nav)}
      >
        <span className="dot">●</span> Fotografia / Retratos / Histórias
      </m.div>

      <m.div
        className="mono number"
        initial={{ opacity: 0, y: 12 }}
        animate={started ? { opacity: 1, y: 0 } : undefined}
        transition={reveal(reduceMotion, REVEAL_DELAYS.nav)}
      >
        {region}
      </m.div>

      <m.div className="word" style={{ x: wordX }} aria-hidden>
        <MaskedWord text={NAME} delay={REVEAL_DELAYS.name} started={started} reduceMotion={reduceMotion} />
      </m.div>

      <m.img
        className="portrait"
        style={{ x: portraitX }}
        alt="Retrato de Gilgamesh segurando uma câmera"
        src={portraitSrc}
        initial={{ opacity: 0, y: 24 }}
        animate={started ? { opacity: 1, y: 0 } : undefined}
        transition={reveal(reduceMotion, REVEAL_DELAYS.portrait)}
      />

      <m.div className="word front" style={{ x: wordX }} aria-hidden>
        <MaskedWord text={NAME} delay={REVEAL_DELAYS.name} started={started} reduceMotion={reduceMotion} />
      </m.div>

      <m.div
        className="intro"
        initial={{ opacity: 0, y: 24 }}
        animate={started ? { opacity: 1, y: 0 } : undefined}
        transition={reveal(reduceMotion, REVEAL_DELAYS.intro)}
      >
        <div className="mono">Por trás da lente</div>
        <h1>{settings.headline}</h1>
        <div className="rule" />
        <p>{settings.intro}</p>
        <a className="pill" href="#portfolio">
          Ver portfólio <i>↗</i>
        </a>
      </m.div>

      {firstPhoto && (
        <m.aside
          className="hero-side"
          initial={{ opacity: 0, y: 24 }}
          animate={started ? { opacity: 1, y: 0 } : undefined}
          transition={reveal(reduceMotion, REVEAL_DELAYS.side)}
        >
          <button className="album" onClick={() => onOpenAlbum(firstPhoto)}>
            <span className="mono">Arquivo / 001</span>
            <b>{firstPhoto.title}</b>
            <span className="mono">Abrir coleção ↗</span>
          </button>
          <div className="side-label mono">
            <span>Álbum fotográfico</span>
            <span>01</span>
          </div>
        </m.aside>
      )}
    </section>
  )
}
