import { useEffect } from 'react'
import Hero from './sections/Hero'
import TrustBar from './sections/TrustBar'
import Dor from './sections/Dor'
import Modulos from './sections/Modulos'
import Bonus from './sections/Bonus'
import Prova from './sections/Prova'
import ParaQuem from './sections/ParaQuem'
import Preco from './sections/Preco'
import AppScreens from './sections/AppScreens'
import Combo from './sections/Combo'
import FAQ from './sections/FAQ'
import Footer from './sections/Footer'

export default function App() {
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          observer.unobserve(e.target)
        }
      })
    }, { threshold: 0.12 })
    reveals.forEach(r => observer.observe(r))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Hero />
      <TrustBar />
      <Dor />
      <Modulos />
      <Bonus />
      <Prova />
      <ParaQuem />
      <Preco />
      <AppScreens />
      <Combo />
      <FAQ />
      <Footer />
    </>
  )
}
