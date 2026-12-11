import { m, useReducedMotion } from 'motion/react'
import { reveal } from '../lib/motion.js'

export default function About({ settings }) {
  const reduceMotion = useReducedMotion()
  const portraitSrc = settings.portrait || '/portrait.webp'

  return (
    <m.section
      className="wrap section about"
      id="sobre"
      initial={{ opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={reveal(reduceMotion, 0)}
    >
      <div className="aboutphoto">
        <img alt="Retrato editorial de Gilgamesh" src={portraitSrc} loading="lazy" />
      </div>
      <div>
        <div className="mono">
          <span className="dot">●</span> 03 / O fotógrafo
        </div>
        <h2>
          Prazer,
          <br />
          Gilgamesh.
        </h2>
        <p>{settings.about}</p>
        <a href="#contato" className="pill">
          Vamos conversar <i>↗</i>
        </a>
      </div>
    </m.section>
  )
}
