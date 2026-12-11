import { m, useReducedMotion } from 'motion/react'
import { reveal } from '../lib/motion.js'

export default function Services({ services, onPickService }) {
  const reduceMotion = useReducedMotion()

  return (
    <section className="wrap section" id="servicos">
      <m.div
        className="heading"
        initial={{ opacity: 0, y: 24 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={reveal(reduceMotion, 0)}
      >
        <div>
          <div className="mono">
            <span className="dot">●</span> 02 / Possibilidades
          </div>
          <h2>Serviços.</h2>
        </div>
        <p>Cada ensaio é planejado de acordo com a sua história.</p>
      </m.div>

      <div className="services">
        {services.map((service, index) => (
          <article key={service.id} className="service">
            <div className="mono">{String(index + 1).padStart(2, '0')} / Serviço</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            {service.price && <p>{service.price}</p>}
            <button onClick={() => onPickService(service.title)}>Consultar ↗</button>
          </article>
        ))}
      </div>
    </section>
  )
}
