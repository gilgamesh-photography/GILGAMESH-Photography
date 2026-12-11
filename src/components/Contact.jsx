import { useEffect, useState } from 'react'
import { m, useReducedMotion } from 'motion/react'
import { reveal } from '../lib/motion.js'
import { submitQuote } from '../lib/useSite.js'

const EMPTY_FORM = { nome: '', contato: '', servico: '', data: '', local: '', descricao: '', consent: false }

function whatsappHref(whatsapp) {
  return 'https://wa.me/' + whatsapp
}

function whatsappLabel(whatsapp) {
  // O número de exemplo do template é formatado por extenso; qualquer outro número
  // real cadastrado pelo painel aparece com o + na frente, como foi digitado.
  return whatsapp === '5491137910139' ? '+54 9 11 3791-0139' : '+' + whatsapp
}

export default function Contact({ settings, services, prefillService }) {
  const reduceMotion = useReducedMotion()
  const [form, setForm] = useState(EMPTY_FORM)
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState(null) // { text, whatsapp? } | { error }

  useEffect(() => {
    if (prefillService) setForm(f => ({ ...f, servico: prefillService }))
  }, [prefillService])

  const field = name => ({
    value: form[name],
    onChange: event => setForm(f => ({ ...f, [name]: event.target.value }))
  })

  async function handleSubmit(event) {
    event.preventDefault()
    if (event.target.website.value) return // honeypot

    setSending(true)
    setStatus({ text: 'Enviando...' })

    try {
      const result = await submitQuote(form)
      const protocol = result.id.slice(0, 8).toUpperCase()
      setForm(EMPTY_FORM)
      setStatus({
        text: `Pedido recebido! Protocolo: ${protocol}. Entrarei em contato pelo WhatsApp informado.`,
        whatsapp: result.whatsapp
          ? whatsappHref(result.whatsapp) + '?text=' + encodeURIComponent(`Olá! Enviei um pedido de orçamento pelo site. Protocolo: ${protocol}`)
          : null
      })
    } catch (error) {
      setStatus({ text: error.message })
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="contact section" id="contato">
      <div className="wrap">
        <m.div
          className="heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={reveal(reduceMotion, 0)}
        >
          <div>
            <div className="mono">
              <span className="dot">●</span> 04 / Contato
            </div>
            <h2>Vamos criar?</h2>
          </div>
          <p>Conte um pouco sobre a fotografia que você imagina.</p>
        </m.div>

        <div className="direct" id="direct">
          {settings.whatsapp && (
            <>
              <a href={whatsappHref(settings.whatsapp)} target="_blank" rel="noopener noreferrer">
                WhatsApp · {whatsappLabel(settings.whatsapp)} ↗
              </a>
              <span className="mono">Atendimento por mensagens, sem ligações.</span>
            </>
          )}
          {settings.email && <a href={`mailto:${settings.email}`}>E-mail ↗</a>}
          {settings.instagram && (
            <a href={`https://instagram.com/${settings.instagram}`} target="_blank" rel="noopener noreferrer">
              Instagram ↗
            </a>
          )}
          {settings.region && <span className="mono">{settings.region}</span>}
          {!settings.bookings && <p>Solicitações pelo site estão temporariamente pausadas.</p>}
        </div>

        {settings.bookings && (
          <form onSubmit={handleSubmit}>
            <label>
              Nome
              <input name="nome" required placeholder="Seu nome" {...field('nome')} />
            </label>
            <label>
              Seu WhatsApp (com DDI)
              <input
                name="contato"
                type="tel"
                autoComplete="tel"
                required
                placeholder="+55 16 99999-9999"
                {...field('contato')}
              />
            </label>
            <label>
              Tipo de ensaio
              <select name="servico" required {...field('servico')}>
                <option value="">Selecione</option>
                {services.map(service => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
                <option value="Outro">Outro</option>
              </select>
            </label>
            <label>
              Data desejada
              <input type="date" name="data" {...field('data')} />
            </label>
            <label className="wide">
              Local
              <input name="local" placeholder="Cidade ou local do ensaio" {...field('local')} />
            </label>
            <label className="wide">
              Seu projeto
              <textarea name="descricao" rows={4} placeholder="Conte sua ideia..." {...field('descricao')} />
            </label>
            <label className="consent wide">
              <input
                type="checkbox"
                name="consent"
                required
                checked={form.consent}
                onChange={event => setForm(f => ({ ...f, consent: event.target.checked }))}
              />
              Concordo com o uso dos meus dados para responder a este pedido.{' '}
              <a href="/privacidade.html" target="_blank" rel="noopener noreferrer">
                Política de privacidade
              </a>
              .
            </label>
            <input name="website" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" readOnly value="" />
            <button className="pill" type="submit" disabled={sending}>
              Solicitar orçamento <i>↗</i>
            </button>
            <p className="notice wide" role="status">
              {status?.text}
              {status?.whatsapp && (
                <>
                  <br />
                  <a href={status.whatsapp} target="_blank" rel="noopener noreferrer">
                    Continuar no WhatsApp ↗
                  </a>
                </>
              )}
            </p>
          </form>
        )}
      </div>
    </section>
  )
}
