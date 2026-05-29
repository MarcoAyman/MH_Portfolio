import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import StarField from './components/StarField'
import CursorGlow from './components/CursorGlow'
import Hero from './components/Hero'
import About from './components/About'
import MyPath from './components/MyPath'
import Skills from './components/Skills'
import JourneyTimeline from './components/JourneyTimeline'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { ModalProvider } from './context/ModalContext'

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} />
      <CursorGlow />
      <StarField />
      <Navbar />
      <ModalProvider>
        <main>
          <Hero />
          <About />
          <MyPath />
          <Skills />
          <JourneyTimeline />
          <Projects />
          <Contact />
        </main>
      </ModalProvider>
      <Footer />
    </>
  )
}
