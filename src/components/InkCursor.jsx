import { useEffect, useState } from 'react'
import { m, useMotionValue, useSpring, useReducedMotion } from 'motion/react'
import { MEDIA } from '../lib/motion.js'

const TRAIL_SPRING = { stiffness: 420, damping: 34, mass: 0.5 }

function modeFor(target) {
  if (!(target instanceof Element)) return 'dot'
  if (target.closest('a, button')) return 'link'
  return 'dot'
}

/**
 * Substitui o cursor do sistema por um ponto de tinta laranja que se abre num anel
 * fino sobre links e botões — só em mouse/trackpad fino e telas largas o bastante
 * para a composição do site, e nunca quando o visitante pediu menos movimento.
 */
export default function InkCursor() {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(false)
  const [mode, setMode] = useState('dot')
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, TRAIL_SPRING)
  const springY = useSpring(y, TRAIL_SPRING)

  useEffect(() => {
    const fine = window.matchMedia(MEDIA.finePointer)
    const wide = window.matchMedia(MEDIA.composition)
    const sync = () => setActive(fine.matches && wide.matches && !reduceMotion)

    sync()
    fine.addEventListener('change', sync)
    wide.addEventListener('change', sync)

    return () => {
      fine.removeEventListener('change', sync)
      wide.removeEventListener('change', sync)
    }
  }, [reduceMotion])

  useEffect(() => {
    document.documentElement.classList.toggle('ink-cursor-active', active)
    if (!active) return

    const move = event => {
      x.set(event.clientX)
      y.set(event.clientY)
      setMode(modeFor(event.target))
    }

    window.addEventListener('pointermove', move)

    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.classList.remove('ink-cursor-active')
    }
  }, [active, x, y])

  if (!active) return null

  return (
    <m.div className={`ink-cursor ink-cursor-${mode}`} style={{ left: springX, top: springY }} aria-hidden />
  )
}
