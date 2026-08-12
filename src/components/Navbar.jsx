import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

gsap.registerPlugin(ScrollTrigger)

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const navRef = useRef(null)
  const logoRef = useRef(null)
  const linksRef = useRef([])
  const mobileMenuRef = useRef(null)

  useEffect(() => {
    // Animate navbar entrance
    const tl = gsap.timeline({ delay: 0.5 })
    tl.from(logoRef.current, {
      y: -30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    })
    tl.from(
      linksRef.current,
      {
        y: -20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
      },
      '-=0.4'
    )

    // Scroll listener for navbar background
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)

    // Active section tracking
    const sections = navLinks.map((link) => link.href.substring(1))
    sections.forEach((id) => {
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveSection(id),
        onEnterBack: () => setActiveSection(id),
      })
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    if (mobileMenuRef.current) {
      if (isOpen) {
        gsap.to(mobileMenuRef.current, {
          clipPath: 'circle(150% at 95% 5%)',
          duration: 0.6,
          ease: 'power3.inOut',
        })
        gsap.from(mobileMenuRef.current.querySelectorAll('a'), {
          x: 50,
          opacity: 0,
          stagger: 0.08,
          duration: 0.5,
          delay: 0.2,
          ease: 'power3.out',
        })
      } else {
        gsap.to(mobileMenuRef.current, {
          clipPath: 'circle(0% at 95% 5%)',
          duration: 0.5,
          ease: 'power3.inOut',
        })
      }
    }
  }, [isOpen])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setIsOpen(false)
    const el = document.querySelector(href)
    if (el) {
      gsap.to(window, {
        scrollTo: { y: el, offsetY: 80 },
        duration: 1.2,
        ease: 'power3.inOut',
      })
    }
  }

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-dark-900/80 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a
          ref={logoRef}
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="relative group"
        >
          <span className="text-2xl font-bold font-[Outfit] tracking-tight">
            <span className="gradient-text">R</span>
            <span className="text-white/90">S</span>
          </span>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-warm-400 to-gold-400 group-hover:w-full transition-all duration-300" />
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <a
              key={link.name}
              ref={(el) => (linksRef.current[i] = el)}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`nav-link text-sm font-medium tracking-wide uppercase transition-colors duration-300 ${
                activeSection === link.href.substring(1)
                  ? 'text-warm-400'
                  : 'text-white/60 hover:text-white/90'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white/80 hover:text-warm-400 transition-colors z-50"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <HiX size={28} /> : <HiMenuAlt3 size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        ref={mobileMenuRef}
        className="fixed inset-0 bg-dark-900/98 backdrop-blur-2xl md:hidden flex flex-col items-center justify-center gap-8"
        style={{ clipPath: 'circle(0% at 95% 5%)' }}
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={(e) => handleNavClick(e, link.href)}
            className={`text-3xl font-[Outfit] font-semibold tracking-wide transition-colors duration-300 ${
              activeSection === link.href.substring(1)
                ? 'gradient-text'
                : 'text-white/70 hover:text-white'
            }`}
          >
            {link.name}
          </a>
        ))}
      </div>
    </nav>
  )
}
