import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

export default function App() {
  const cursorDotRef = useRef(null)

  useEffect(() => {
    const dot = cursorDotRef.current
    if (!dot) return

    // Only enable custom cursor on non-touch devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouchDevice) {
      dot.style.display = 'none'
      return
    }

    const moveCursor = (e) => {
      gsap.to(dot, {
        x: e.clientX - 4,
        y: e.clientY - 4,
        duration: 0.1,
        ease: 'power2.out',
      })
    }

    window.addEventListener('mousemove', moveCursor)

    // Refresh ScrollTrigger after all content loads
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 500)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      clearTimeout(timer)
    }
  }, [])

  return (
    <div className="relative">
      {/* Custom Cursor Dot */}
      <div ref={cursorDotRef} className="cursor-dot hidden md:block" />

      {/* App Content */}
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
      </main>
      <Footer />
    </div>
  )
}
