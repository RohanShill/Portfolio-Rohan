import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiArrowDown, FiGithub, FiLinkedin } from 'react-icons/fi'

gsap.registerPlugin(ScrollTrigger)

const roles = ['Frontend Developer', 'React Specialist', 'Aspiring Full Stack Dev', 'ICT Instructor']

export default function Hero() {
  const sectionRef = useRef(null)
  const greetingRef = useRef(null)
  const rohanRef = useRef(null)
  const shillRef = useRef(null)
  const subtitleRef = useRef(null)
  const taglineRef = useRef(null)
  const ctaRef = useRef(null)
  const socialRef = useRef(null)

  const roleRef = useRef(null)
  const roleIndexRef = useRef(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.8 })

      // 1. Greeting
      tl.from(greetingRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
      })

      // 2. ROHAN & SHILL entrance
      tl.from(rohanRef.current, {
        y: 80,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
      }, '-=0.3')

      tl.from(shillRef.current, {
        y: 80,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
      }, '-=0.7')

      // 3. Subtitle fade up
      tl.from(
        subtitleRef.current,
        {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
        },
        '-=0.4'
      )

      // 4. Tagline
      tl.from(
        taglineRef.current,
        {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
        },
        '-=0.4'
      )

      // 5. CTA buttons
      tl.from(
        ctaRef.current.children,
        {
          y: 30,
          opacity: 0,
          scale: 0.9,
          stagger: 0.12,
          duration: 0.6,
          ease: 'back.out(1.7)',
        },
        '-=0.3'
      )

      // 6. Social links
      tl.from(
        socialRef.current.children,
        {
          x: -20,
          opacity: 0,
          stagger: 0.1,
          duration: 0.5,
          ease: 'power3.out',
        },
        '-=0.3'
      )


      // ================= SCROLL TRIGGER NAME SPLIT EFFECT =================
      // As user scrolls down through the hero section:
      // ROHAN moves to the right
      gsap.to(rohanRef.current, {
        x: '35%',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })

      // SHILL moves to the left
      gsap.to(shillRef.current, {
        x: '-35%',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })

      // Role text morphing
      const morphRole = () => {
        const el = roleRef.current
        if (!el) return

        roleIndexRef.current = (roleIndexRef.current + 1) % roles.length

        gsap.to(el, {
          y: -20,
          opacity: 0,
          duration: 0.4,
          ease: 'power2.in',
          onComplete: () => {
            el.textContent = roles[roleIndexRef.current]
            gsap.fromTo(
              el,
              { y: 20, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }
            )
          },
        })
      }

      const interval = setInterval(morphRole, 3000)
      return () => clearInterval(interval)
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const scrollToProjects = () => {
    const el = document.querySelector('#projects')
    if (el) {
      gsap.to(window, { scrollTo: { y: el, offsetY: 80 }, duration: 1.2, ease: 'power3.inOut' })
    }
  }

  const scrollToContact = () => {
    const el = document.querySelector('#contact')
    if (el) {
      gsap.to(window, { scrollTo: { y: el, offsetY: 80 }, duration: 1.2, ease: 'power3.inOut' })
    }
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen pt-24 pb-16 flex items-center justify-center overflow-hidden"
    >
      {/* Floating Orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto w-full flex flex-col items-center justify-center">
        {/* Greeting */}
        <p
          ref={greetingRef}
          className="text-warm-400/80 text-sm md:text-base font-medium tracking-[0.3em] uppercase mb-4 font-[Outfit] text-center"
        >
          Hello, I&apos;m
        </p>

        {/* HERO SCROLL SPLIT NAME */}
        <div className="my-2 select-none overflow-hidden space-y-1 md:space-y-2 w-full flex flex-col items-center">
          {/* ROHAN - moves right on scroll */}
          <div className="overflow-hidden w-full flex justify-center">
            <h1
              ref={rohanRef}
              className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-[Outfit] font-black tracking-tight leading-none text-center uppercase"
              style={{
                WebkitTextStroke: '2px rgba(249, 115, 22, 0.45)',
                WebkitTextFillColor: 'transparent',
              }}
            >
              ROHAN
            </h1>
          </div>

          {/* SHILL - moves left on scroll */}
          <div className="overflow-hidden w-full flex justify-center">
            <h1
              ref={shillRef}
              className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-[Outfit] font-black tracking-tight leading-none text-center uppercase gradient-text"
            >
              SHILL
            </h1>
          </div>
        </div>

        {/* Role Morphing */}
        <div ref={subtitleRef} className="my-6 w-full flex justify-center">
          <div className="flex items-center justify-center gap-3 text-xl md:text-2xl lg:text-3xl font-[Outfit] font-light text-center">
            <span className="text-white/50">&lt;</span>
            <span ref={roleRef} className="gradient-text font-semibold">
              {roles[0]}
            </span>
            <span className="text-white/50">/&gt;</span>
          </div>
        </div>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="text-white/50 text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed text-center"
        >
          Crafting pixel-perfect interfaces today, architecting full-stack systems tomorrow.
          <br className="hidden sm:block" />
          Currently shaping minds as an{' '}
          <span className="text-warm-300 font-medium">ICT Instructor</span> while building the web
          of the future.
        </p>

        {/* CTA Buttons & Social Links */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <button
            onClick={scrollToProjects}
            className="group relative px-8 py-3 bg-gradient-to-r from-warm-500 to-warm-600 text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(249,115,22,0.3)] hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-2">
              View My Work
              <FiArrowDown className="group-hover:translate-y-0.5 transition-transform duration-300" />
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-warm-600 to-gold-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>

          <div ref={socialRef} className="flex items-center gap-3">
            <a
              href="https://github.com/RohanShill"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 text-white/80 text-xs font-semibold hover:border-warm-400/40 hover:text-warm-300 hover:bg-white/[0.04] transition-all duration-300 hover:scale-105"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <FiGithub size={16} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/rohanshill/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 text-white/80 text-xs font-semibold hover:border-warm-400/40 hover:text-warm-300 hover:bg-white/[0.04] transition-all duration-300 hover:scale-105"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <FiLinkedin size={16} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>


    </section>
  )
}
