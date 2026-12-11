import { useState } from 'react'
import { LazyMotion, domAnimation } from 'motion/react'
import { useSite } from './lib/useSite.js'
import Splash from './components/Splash.jsx'
import InkCursor from './components/InkCursor.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Portfolio from './components/Portfolio.jsx'
import Services from './components/Services.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import PhotoDialog from './components/PhotoDialog.jsx'

export default function App() {
  const { settings, services, photos, status } = useSite()
  const [heroStarted, setHeroStarted] = useState(false)
  const [openPhoto, setOpenPhoto] = useState(null)
  const [prefillService, setPrefillService] = useState('')

  const publishedServices = services.filter(s => s.published !== false)
  const firstPhoto = photos[0] || null

  function pickService(title) {
    setPrefillService(title)
    document.getElementById('contato')?.scrollIntoView()
  }

  return (
    <LazyMotion features={domAnimation}>
      <Splash onDone={() => setHeroStarted(true)} />
      <InkCursor />

      <Nav />

      <main>
        <Hero
          settings={settings}
          firstPhoto={firstPhoto}
          started={heroStarted}
          onOpenAlbum={setOpenPhoto}
        />

        <Portfolio photos={status === 'error' ? [] : photos} onOpenPhoto={setOpenPhoto} />

        {status === 'error' && <p className="wrap empty">O portfólio está temporariamente indisponível.</p>}

        <Services services={publishedServices} onPickService={pickService} />
        <About settings={settings} />
        <Contact settings={settings} services={publishedServices} prefillService={prefillService} />
      </main>

      <Footer />

      <PhotoDialog photo={openPhoto} onClose={() => setOpenPhoto(null)} />
    </LazyMotion>
  )
}
