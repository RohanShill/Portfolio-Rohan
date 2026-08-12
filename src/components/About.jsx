import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { animateCounter } from '../utils/animations'
import { FiBookOpen, FiLayers, FiCheckCircle } from 'react-icons/fi'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: 3, suffix: '+', label: 'Featured Projects' },
  { value: 2, suffix: '+', label: 'Years Coding' },
  { value: 10, suffix: '+', label: 'Tech Stack' },
]

const checklist = [
  'Modern React 19',
  'Tailwind CSS',
  'Async JS & APIs',
  'ICT Educator',
]

const focuses = [
  {
    icon: FiBookOpen,
    badge: 'TEACHING',
    title: 'ICT Instructor',
    description:
      'Teaching computer science and programming concepts to students, strengthening core web development fundamentals.',
  },
  {
    icon: FiLayers,
    badge: 'GROWTH',
    title: 'Full Stack Aspirant',
    description:
      'Expanding into Node.js, Express REST APIs, and database management with relational SQLite databases.',
  },
]

export default function About() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const dividerRef = useRef(null)
  const taglineRef = useRef(null)
  const badgeRef = useRef(null)
  const bioRef = useRef(null)
  const checklistWrapperRef = useRef(null)
  const statsWrapperRef = useRef(null)
  const statsRef = useRef([])
  const focusSectionRef = useRef(null)
  const focusDividerRef = useRef(null)
  const focusRefs = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Heading & Divider ──
      gsap.from(headingRef.current, {
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })

      gsap.from(dividerRef.current, {
        scaleX: 0,
        duration: 1,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })

      // ── Tagline – line reveal ──
      if (taglineRef.current) {
        gsap.from(taglineRef.current, {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: taglineRef.current,
            start: 'top 85%',
          },
        })
      }

      // ── Badge ──
      if (badgeRef.current) {
        gsap.from(badgeRef.current, {
          y: 20,
          opacity: 0,
          duration: 0.7,
          delay: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: badgeRef.current,
            start: 'top 88%',
          },
        })
      }

      // ── Bio paragraph ──
      if (bioRef.current) {
        gsap.from(bioRef.current, {
          y: 30,
          opacity: 0,
          duration: 1,
          delay: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bioRef.current,
            start: 'top 88%',
          },
        })
      }

      // ── Checklist – whole row slides up ──
      if (checklistWrapperRef.current) {
        gsap.from(checklistWrapperRef.current.children, {
          y: 25,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: checklistWrapperRef.current,
            start: 'top 90%',
          },
        })
      }

      // ── Stats – counter + stagger ──
      if (statsWrapperRef.current) {
        gsap.from(statsWrapperRef.current, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: statsWrapperRef.current,
            start: 'top 88%',
          },
        })
      }

      statsRef.current.forEach((statEl) => {
        if (!statEl) return
        const valueEl = statEl.querySelector('.stat-value')
        const value = parseInt(valueEl?.dataset.value || '0')
        ScrollTrigger.create({
          trigger: statEl,
          start: 'top 90%',
          onEnter: () => {
            animateCounter(valueEl, value, { duration: 2 })
          },
          once: true,
        })
      })

      // ── Focus section divider ──
      if (focusDividerRef.current) {
        gsap.from(focusDividerRef.current, {
          scaleX: 0,
          duration: 1.2,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: focusDividerRef.current,
            start: 'top 90%',
          },
        })
      }

      // ── Focus items – icon + text staggered entrance ──
      focusRefs.current.forEach((el, i) => {
        if (!el) return

        const icon = el.querySelector('.focus-icon')
        const textBlock = el.querySelector('.focus-text')
        const line = el.querySelector('.focus-line')

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
          },
        })

        // Icon pops in first
        tl.from(icon, {
          scale: 0,
          opacity: 0,
          rotate: -45,
          duration: 0.5,
          ease: 'back.out(1.7)',
        })

        // Text slides in from the right
        tl.from(
          textBlock,
          {
            x: 50,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
          },
          '-=0.25'
        )

        // Bottom accent line grows
        if (line) {
          tl.from(
            line,
            {
              scaleX: 0,
              duration: 0.6,
              ease: 'power3.inOut',
            },
            '-=0.3'
          )
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen py-24 md:py-32 flex flex-col justify-center items-center overflow-hidden bg-[#0d0d0d]"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[650px] bg-amber-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 w-full relative z-10">
        {/* ── Section Header ── */}
        <div className="text-center mb-20">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-[0.25em] uppercase bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-4"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            GET TO KNOW ME
          </span>
          <h2
            ref={headingRef}
            className="text-4xl sm:text-5xl font-black text-white leading-tight mb-5"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            About <span className="gradient-text">Me</span>
          </h2>
          <div
            ref={dividerRef}
            className="section-divider mx-auto origin-center"
          />
        </div>

        {/* ── Tagline ── */}
        <h3
          ref={taglineRef}
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-snug mb-6"
          style={{ fontFamily: 'Outfit, sans-serif' }}
        >
          Building user-first web applications with{' '}
          <span className="gradient-text">code</span>, precision, and passion.
        </h3>

        {/* ── Role Badge ── */}
        <span
          ref={badgeRef}
          className="inline-block text-xs font-bold uppercase tracking-widest text-amber-400 mb-6"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          Frontend Developer &amp; ICT Educator
        </span>

        {/* ── Bio ── */}
        <p
          ref={bioRef}
          className="text-neutral-400 text-base md:text-lg leading-relaxed max-w-3xl mb-10"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          I&apos;m{' '}
          <span className="text-amber-300 font-semibold">Rohan Shill</span>, a
          Frontend Developer and ICT Instructor based in India. I specialize in
          building responsive, performant React applications while helping
          students master core computer science and web development principles.
        </p>

        {/* ── Checklist ── */}
        <div
          ref={checklistWrapperRef}
          className="flex flex-wrap gap-x-10 gap-y-4 mb-20"
        >
          {checklist.map((item) => (
            <div key={item} className="flex items-center gap-3 group">
              <FiCheckCircle
                className="text-amber-400 shrink-0 group-hover:scale-110 transition-transform duration-300"
                size={18}
              />
              <span
                className="text-neutral-300 text-sm font-medium group-hover:text-amber-300 transition-colors duration-300"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {item}
              </span>
            </div>
          ))}
        </div>

        {/* ── Stats ── */}
        <div
          ref={statsWrapperRef}
          className="grid grid-cols-3 gap-6 md:gap-10 mb-24 py-10 border-t border-b border-neutral-800/60"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              ref={(el) => (statsRef.current[i] = el)}
              className="text-center"
            >
              <div className="flex items-baseline justify-center gap-1">
                <span
                  className="stat-value text-4xl sm:text-5xl md:text-6xl font-black text-amber-400"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                  data-value={stat.value}
                >
                  0
                </span>
                <span
                  className="text-3xl sm:text-4xl md:text-5xl font-black text-amber-400"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  {stat.suffix}
                </span>
              </div>
              <p
                className="text-neutral-500 text-[11px] md:text-xs font-semibold tracking-widest uppercase mt-3"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* ── What I Do ── */}
        <div className="pt-4 pb-8">
          <div
            ref={focusDividerRef}
            className="w-full h-px bg-gradient-to-r from-transparent via-neutral-700 to-transparent mb-8 origin-center"
          />
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest text-amber-400 mb-14"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            What I Do
          </span>

          <div ref={focusSectionRef} className="space-y-14">
            {focuses.map((item, i) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  ref={(el) => (focusRefs.current[i] = el)}
                  className="flex items-start gap-6 group py-6 px-5 md:px-8 rounded-2xl hover:bg-neutral-900/50 transition-all duration-400"
                >
                  {/* Icon */}
                  <div className="focus-icon w-14 h-14 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0 mt-0.5 group-hover:bg-amber-500/20 group-hover:scale-110 transition-all duration-300">
                    <Icon size={24} />
                  </div>

                  {/* Text Content */}
                  <div className="focus-text flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <h4
                        className="text-xl md:text-2xl font-bold text-white group-hover:text-amber-300 transition-colors duration-300"
                        style={{ fontFamily: 'Outfit, sans-serif' }}
                      >
                        {item.title}
                      </h4>
                      <span
                        className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400/70 border border-amber-500/15"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <p
                      className="text-neutral-400 text-sm md:text-base leading-relaxed max-w-xl mb-4"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {item.description}
                    </p>
                    {/* Accent line */}
                    <div className="focus-line h-[2px] w-16 bg-gradient-to-r from-amber-500 to-amber-400/0 origin-left group-hover:w-24 transition-all duration-500" />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
