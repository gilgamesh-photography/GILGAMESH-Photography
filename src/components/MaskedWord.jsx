import { m } from 'motion/react'
import { reveal, LETTER_STAGGER } from '../lib/motion.js'

/**
 * Mostra `text` com cada letra entrando de baixo para cima, em sequência — a mesma
 * ideia do MaskedWord do componente de referência, simplificada (sem medir kerning,
 * já que aqui o nome é só mais uma palavra do layout, não um título solto).
 */
export default function MaskedWord({ text, delay = 0, started = true, reduceMotion = false }) {
  const letters = [...text]

  return (
    <span aria-hidden className="maskedWord">
      {letters.map((letter, index) => (
        <span className="maskedWord-mask" key={`${letter}-${index}`}>
          <m.span
            className="maskedWord-letter"
            initial={{ y: '105%' }}
            animate={started ? { y: '0%' } : undefined}
            transition={reveal(reduceMotion, delay + index * LETTER_STAGGER, 0.9)}
          >
            {letter === ' ' ? '\u00a0' : letter}
          </m.span>
        </span>
      ))}
    </span>
  )
}
