import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  SiHtml5, SiCss, SiTailwindcss,
  SiJavascript, SiReact, SiRedux,
  SiReactrouter, SiReacthookform,
  SiTypescript, SiGit, SiGithub,
  SiVite, SiNodedotjs, SiExpress,
} from 'react-icons/si'
import { TbApi } from 'react-icons/tb'
import { BsDatabaseFill } from 'react-icons/bs'

gsap.registerPlugin(ScrollTrigger)

function getCardParts(card) {
  return {
    shell: card?.querySelector('[data-card-shell]'),
    eyebrow: card?.querySelector('[data-card-eyebrow]'),
    title: card?.querySelector('[data-card-title]'),
    description: card?.querySelector('[data-card-description]'),
    skills: card?.querySelectorAll('[data-skill-item]') || [],
  }
}

const skillCategories = [
  {
    number: '01',
    title: 'Core Web Development',
    subtitle: 'The Foundation Layer',
    description: 'Semantic HTML5 structures, responsive CSS3 layouts with Grid and Flexbox, and utility-first styling with Tailwind CSS for beautiful, accessible web pages.',
    accent: '#E34F26',
    skills: [
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: SiCss, color: '#1572B6' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
    ],
  },
  {
    number: '02',
    title: 'JavaScript (ES6+)',
    subtitle: 'Language and Engine Mastery',
    description: 'Deep JavaScript fundamentals including closures, prototypes, execution context, the event loop, async patterns, DOM manipulation, and browser storage APIs.',
    accent: '#F7DF1E',
    skills: [
      { name: 'ES6+ Core', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'Async / Await', icon: TbApi, color: '#F59E0B' },
      { name: 'DOM and Storage', icon: SiJavascript, color: '#FBBF24' },
    ],
  },
  {
    number: '03',
    title: 'React Ecosystem',
    subtitle: 'Modern Frontend Architecture',
    description: 'Component-driven UI with React 19, global state via Redux Toolkit and Context API, routing with React Router, and forms powered by React Hook Form.',
    accent: '#61DAFB',
    skills: [
      { name: 'React 19', icon: SiReact, color: '#61DAFB' },
      { name: 'Redux Toolkit', icon: SiRedux, color: '#764ABC' },
      { name: 'React Router', icon: SiReactrouter, color: '#CA4245' },
      { name: 'React Hook Form', icon: SiReacthookform, color: '#EC5990' },
    ],
  },
  {
    number: '04',
    title: 'TypeScript and Tooling',
    subtitle: 'Type Safety and Dev Experience',
    description: 'Strongly typed, scalable code with TypeScript, solid Git and GitHub workflows, and a fast Vite-based setup for modern frontend development.',
    accent: '#3178C6',
    skills: [
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: '#E0E0E0' },
      { name: 'Vite', icon: SiVite, color: '#646CFF' },
    ],
  },
  {
    number: '05',
    title: 'Backend and Databases',
    subtitle: 'Full-Stack Journey',
    description: 'Expanding into Node.js and Express for REST APIs and server logic, while building practical experience with relational databases like SQLite.',
    accent: '#339933',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'Express.js', icon: SiExpress, color: '#E0E0E0' },
      { name: 'SQLite', icon: BsDatabaseFill, color: '#47A248' },
    ],
  },
]

export default function Skills() {
  const sectionRef = useRef(null)
  const pinWrapRef = useRef(null)
  const cardsRef = useRef([])
  const progressRef = useRef(null)
  const dotsRef = useRef([])

  useGSAP(() => {
    const total = skillCategories.length

    cardsRef.current.forEach((card, i) => {
      if (!card) return
      const parts = getCardParts(card)

      gsap.set(
        card,
        i === 0
          ? { autoAlpha: 1 }
          : { autoAlpha: 0 }
      )
      gsap.set(parts.shell, i === 0
        ? { y: 0, scale: 1 }
        : { y: 48, scale: 0.94 }
      )
      gsap.set([parts.eyebrow, parts.title, parts.description], i === 0
        ? { y: 0, autoAlpha: 1 }
        : { y: 24, autoAlpha: 0 }
      )
      gsap.set(parts.skills, i === 0
        ? { y: 0, autoAlpha: 1 }
        : { y: 18, autoAlpha: 0 }
      )
    })

    dotsRef.current.forEach((dot, i) => {
      if (!dot) return
      gsap.set(dot, { scale: i === 0 ? 1.8 : 1, opacity: i === 0 ? 1 : 0.35 })
    })

    gsap.set(progressRef.current, {
      scaleX: 0,
      transformOrigin: 'left center',
    })

    const tl = gsap.timeline({
      defaults: {
        ease: 'power3.out',
      },
      scrollTrigger: {
        trigger: pinWrapRef.current,
        start: 'top top',
        end: `+=${(total - 1) * 200}vh`,
        pin: true,
        scrub: 1.2,
      },
    })

    for (let i = 0; i < total - 1; i += 1) {
      const cur = cardsRef.current[i]
      const next = cardsRef.current[i + 1]
      const curParts = getCardParts(cur)
      const nextParts = getCardParts(next)

      tl.to(curParts.skills, {
        y: -16,
        autoAlpha: 0,
        stagger: 0.05,
        duration: 0.22,
        ease: 'power2.in',
      })
        .to(
          [curParts.eyebrow, curParts.title, curParts.description],
          {
            y: -24,
            autoAlpha: 0,
            stagger: 0.05,
            duration: 0.24,
            ease: 'power2.in',
          },
          '<0.02'
        )
        .to(
          curParts.shell,
          {
            y: -42,
            scale: 0.94,
            duration: 0.34,
            ease: 'expo.in',
          },
          '<'
        )
        .to(
          cur,
          {
            autoAlpha: 0,
            duration: 0.12,
          },
          '<0.14'
        )
        .set(next, { autoAlpha: 1 }, '<')
        .fromTo(
          nextParts.shell,
          { y: 56, scale: 0.94 },
          { y: 0, scale: 1, duration: 0.48, ease: 'expo.out' },
          '<0.02'
        )
        .fromTo(
          [nextParts.eyebrow, nextParts.title, nextParts.description],
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.32,
            stagger: 0.06,
            ease: 'power3.out',
          },
          '<0.10'
        )
        .fromTo(
          nextParts.skills,
          { y: 18, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.26,
            stagger: 0.08,
            ease: 'power3.out',
          },
          '<0.06'
        )
        .to(
          progressRef.current,
          {
            scaleX: (i + 1) / (total - 1),
            duration: 0.4,
            ease: 'none',
          },
          '<'
        )
        .to(
          dotsRef.current[i],
          { scale: 1, opacity: 0.35, duration: 0.2, ease: 'power2.out' },
          '<'
        )
        .to(
          dotsRef.current[i + 1],
          { scale: 1.8, opacity: 1, duration: 0.2, ease: 'power2.out' },
          '<'
        )
        .to({}, { duration: 1.9 })
    }
  }, { scope: sectionRef })

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden"
    >
      <div className="absolute top-1/3 right-0 z-0 h-[600px] w-[600px] rounded-full bg-warm-500/5 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 z-0 h-[500px] w-[500px] rounded-full bg-gold-500/5 blur-[140px] pointer-events-none" />

      <div
        ref={pinWrapRef}
        className="relative flex h-screen w-full flex-col items-center justify-center gap-8 px-6 py-10"
      >
        <div className="text-center flex-shrink-0">
          <p
            className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-warm-400"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            What I Work With
          </p>
          <h2
            className="text-4xl font-black leading-tight text-white sm:text-5xl"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            My <span className="gradient-text">Skills</span>
          </h2>

          <div className="mx-auto mt-4 h-0.5 w-40 overflow-hidden rounded-full bg-white/10">
            <div
              ref={progressRef}
              className="h-full rounded-full bg-gradient-to-r from-warm-500 to-gold-400"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>

        <div className="relative mx-auto flex-1 w-full max-w-5xl" style={{ maxHeight: '380px' }}>
          {skillCategories.map((cat, i) => (
            <div
              key={cat.title}
              ref={(el) => {
                cardsRef.current[i] = el
              }}
              className="absolute inset-0 flex overflow-hidden rounded-2xl"
              style={{ willChange: 'opacity' }}
            >
              <div
                data-card-shell
                className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl p-8"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: `1px solid ${cat.accent}22`,
                  boxShadow: `0 8px 40px ${cat.accent}08, inset 0 0 30px rgba(0,0,0,0.15)`,
                  backdropFilter: 'blur(12px)',
                  willChange: 'transform, opacity',
                }}
              >
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{ background: `radial-gradient(ellipse at -10% 50%, ${cat.accent}20 0%, transparent 65%)` }}
                />

                <div className="relative z-10 flex h-full flex-col justify-center">
                  <div data-card-eyebrow className="mb-3 flex items-center gap-3">
                    <div
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-[11px] font-black"
                      style={{
                        fontFamily: 'Outfit, sans-serif',
                        background: `${cat.accent}20`,
                        border: `1px solid ${cat.accent}40`,
                        color: cat.accent,
                      }}
                    >
                      {cat.number}
                    </div>
                    <span
                      className="text-[10px] font-bold uppercase tracking-[0.2em]"
                      style={{ fontFamily: 'Inter, sans-serif', color: cat.accent }}
                    >
                      {cat.subtitle}
                    </span>
                  </div>

                  <h3
                    data-card-title
                    className="mb-3 text-2xl font-black leading-tight text-white md:text-3xl"
                    style={{ fontFamily: 'Outfit, sans-serif' }}
                  >
                    {cat.title}
                  </h3>

                  <p
                    data-card-description
                    className="text-sm leading-relaxed text-white/60"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {cat.description}
                  </p>
                </div>

                <div
                  className="absolute bottom-0 left-0 right-0 h-px"
                  style={{ background: `linear-gradient(90deg, ${cat.accent}45, transparent 70%)` }}
                />
              </div>

              <div
                className="my-6 w-px"
                style={{ background: `linear-gradient(180deg, transparent, ${cat.accent}25, transparent)` }}
              />

              <div className="relative flex w-72 flex-col justify-center gap-3 p-6">
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{ background: `radial-gradient(ellipse at 110% 50%, ${cat.accent}12 0%, transparent 65%)` }}
                />

                {cat.skills.map((skill) => {
                  const Icon = skill.icon

                  return (
                    <div
                      key={skill.name}
                      data-skill-item
                      className="skill-card relative z-10 flex cursor-default items-center gap-3 rounded-xl px-3.5 py-2.5"
                      style={{ background: `${skill.color}08`, border: `1px solid ${skill.color}18` }}
                    >
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                        style={{ background: `${skill.color}15`, border: `1px solid ${skill.color}30` }}
                      >
                        <Icon size={19} style={{ color: skill.color }} />
                      </div>
                      <span
                        className="flex-1 text-sm font-semibold text-white/85"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        {skill.name}
                      </span>
                      <div
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: skill.color, boxShadow: `0 0 6px ${skill.color}` }}
                      />
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2.5 flex-shrink-0">
          {skillCategories.map((cat, i) => (
            <div
              key={cat.title}
              ref={(el) => {
                dotsRef.current[i] = el
              }}
              className="h-1.5 w-1.5 rounded-full transition-all duration-300"
              style={{ background: cat.accent, opacity: i === 0 ? 1 : 0.35 }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
