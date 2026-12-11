import { useState } from 'react'

const LINKS = [
  { href: '#portfolio', label: 'Portfólio' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' }
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="wrap nav">
      <a className="logo" href="#inicio">
        GILGAMESH
        <small>PHOTOGRAPHY</small>
      </a>

      <nav className={`navlinks${open ? ' open' : ''}`} aria-label="Navegação">
        {LINKS.map(link => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>

      <a className="pill" href="#contato">
        Orçamento <i>↗</i>
      </a>

      <button className="menu" aria-label="Abrir menu" aria-expanded={open} onClick={() => setOpen(v => !v)}>
        ☰
      </button>
    </header>
  )
}
