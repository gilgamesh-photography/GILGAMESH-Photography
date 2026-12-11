import { useMemo, useState } from 'react'
import { m, useReducedMotion } from 'motion/react'
import { reveal } from '../lib/motion.js'

export default function Portfolio({ photos, onOpenPhoto }) {
  const reduceMotion = useReducedMotion()
  const [filter, setFilter] = useState('all')

  const categories = useMemo(() => [...new Set(photos.map(p => p.category))], [photos])
  const visible = filter === 'all' ? photos : photos.filter(p => p.category === filter)
  const activeFilter = categories.includes(filter) ? filter : 'all'

  return (
    <section className="wrap section" id="portfolio">
      <m.div
        className="heading"
        initial={{ opacity: 0, y: 24 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={reveal(reduceMotion, 0)}
      >
        <div>
          <div className="mono">
            <span className="dot">●</span> 01 / O olhar
          </div>
          <h2>Portfólio.</h2>
        </div>
        <p>Uma seleção de histórias contadas através da luz.</p>
      </m.div>

      <div className="filters" aria-label="Filtrar coleções">
        <button className="filter" aria-pressed={activeFilter === 'all'} onClick={() => setFilter('all')}>
          Todas
        </button>
        {categories.map(category => (
          <button
            key={category}
            className="filter"
            aria-pressed={activeFilter === category}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="gallery" id="gallery">
        {visible.length === 0 && <div className="empty">Novas coleções serão publicadas aqui.</div>}
        {visible.map(photo => (
          <button key={photo.id} className="gallery-card" onClick={() => onOpenPhoto(photo)}>
            <img src={photo.image} alt={photo.alt || photo.title} loading="lazy" />
            <h3>{photo.title}</h3>
            <span className="mono">{photo.category}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
