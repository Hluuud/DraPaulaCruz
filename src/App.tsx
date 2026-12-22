import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Invite } from './components/Invite'
import { Pillars } from './components/Pillars'
import { Treatments } from './components/Treatments'
import { WhatsAppFab } from './components/WhatsAppFab'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Treatments />
        <Pillars />
        <Invite />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
