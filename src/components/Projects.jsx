import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Sparkles,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    title: 'ICT Offline Exam Portal',
    category: 'Full-Stack LAN Examination System',
    index: '01',
    description:
      'A secure, zero-internet exam platform designed for institutional deployment. Features live student supervision, automatic anti-cheat lockdown, and instant local result analytics.',
    highlights: [
      'Full-screen anti-cheat & tab switch lock',
      'Live teacher monitoring dashboard',
      'Zero-latency LAN deployment via SQLite',
      'Randomized questions per candidate',
    ],
    tech: ['React 19', 'Tailwind CSS', 'Context API', 'Node.js', 'Express', 'SQLite'],
    githubUrl: null,
    liveUrl: null,
    accent: '#f59e0b',
  },
  {
    title: 'KharchaTracker Pro',
    category: 'Client-Side Expense & Budget System',
    index: '02',
    description:
      'A high-speed browser-first personal finance platform with multi-user session management, real-time category budget tracking, and persistent browser storage sync.',
    highlights: [
      'Multi-user sign-up & authentication',
      'Dynamic income vs expense allocation',
      'Persistent data via Web Storage API',
      'Modular clean-architecture frontend',
    ],
    tech: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'Web Storage API', 'Vercel'],
    githubUrl: 'https://github.com/RohanShill/KharchaTracker-pro',
    liveUrl: 'https://fin-track-pro-rosy.vercel.app',
    accent: '#10b981',
  },
  {
    title: 'FocusGuard',
    category: 'AI-Powered Productivity & Focus Shield',
    index: '03',
    description:
      'An intelligent study assistant using webcam vision to detect distraction loops, auto-pause media, and generate focus pulse analytics with interactive charts.',
    highlights: [
      'Webcam focus tracking via Gemini Vision AI',
      'Synchronized YouTube player auto-pause',
      'Focus pulse analytics with Recharts',
      'Custom Liquid Glass UI & theme unlocks',
    ],
    tech: ['React 19', 'TypeScript', 'Tailwind CSS', 'Gemini AI', 'Recharts'],
    githubUrl: 'https://github.com/RohanShill/FocusGuard',
    liveUrl: 'https://focus-guard-pi.vercel.app',
    accent: '#06b6d4',
  },
]

export default function Projects() {
  const sectionRef = useRef(null)
  const pinWrapRef = useRef(null)
  const slidesRef = useRef([])
  const progressRef = useRef(null)
  const counterRef = useRef(null)

  useGSAP(() => {
    const total = projects.length

    // Set initial state — only first slide visible
    slidesRef.current.forEach((slide, i) => {
      if (!slide) return
      if (i === 0) {
        gsap.set(slide, { autoAlpha: 1 })
        gsap.set(slide.querySelectorAll('[data-anim]'), { y: 0, autoAlpha: 1 })
      } else {
        gsap.set(slide, { autoAlpha: 0 })
        gsap.set(slide.querySelectorAll('[data-anim]'), { y: 40, autoAlpha: 0 })
      }
    })

    // Main pinned scroll timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: pinWrapRef.current,
        start: 'top top',
        end: `+=${(total - 1) * 200}vh`,
        pin: true,
        scrub: 1.5,
        onUpdate: (self) => {
          // Update progress bar
          if (progressRef.current) {
            progressRef.current.style.width = `${self.progress * 100}%`
          }
          // Update counter
          if (counterRef.current) {
            const idx = Math.min(Math.floor(self.progress * total), total - 1)
            counterRef.current.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
          }
        },
      },
    })

    // Transitions between each project
    for (let i = 0; i < total - 1; i++) {
      const cur = slidesRef.current[i]
      const next = slidesRef.current[i + 1]
      if (!cur || !next) continue

      const curItems = cur.querySelectorAll('[data-anim]')
      const nextItems = next.querySelectorAll('[data-anim]')

      // Exit current slide items — staggered upward
      tl.to(curItems, {
        y: -30,
        autoAlpha: 0,
        stagger: 0.04,
        duration: 0.3,
        ease: 'power2.in',
      })

      // Hide current slide
      tl.to(cur, { autoAlpha: 0, duration: 0.1 }, '<0.2')

      // Show next slide
      tl.set(next, { autoAlpha: 1 })

      // Enter next slide items — staggered from below
      tl.fromTo(
        nextItems,
        { y: 40, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, stagger: 0.06, duration: 0.35, ease: 'power3.out' },
        '<0.05'
      )

      // Hold pause
      tl.to({}, { duration: 2.0 })
    }
  }, { scope: sectionRef })

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative bg-[#07090e] overflow-hidden"
    >
      {/* ── PIN WRAPPER: Full viewport ── */}
      <div
        ref={pinWrapRef}
        className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden"
      >
        {/* Fixed Top Header */}
        <div className="absolute top-8 left-0 right-0 z-20 px-8 md:px-16">
          <div className="absolute left-1/2 top-0 flex -translate-x-1/2 flex-col items-center text-center">
            <div
              className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-amber-300 mb-1"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >


            </div>
            <h2
              className="w-full text-center text-3xl sm:text-4xl font-black text-white"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Featured <span className="gradient-text">Projects</span>
            </h2>
          </div>

          <div className="absolute right-8 top-0 hidden sm:flex flex-col items-end gap-1.5 md:right-16">
            <span
              ref={counterRef}
              className="text-sm font-black tracking-wider text-white/60"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              01 / {String(projects.length).padStart(2, '0')}
            </span>
            <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
              <div
                ref={progressRef}
                className="h-full bg-gradient-to-r from-amber-500 to-gold-400 rounded-full"
                style={{ width: '0%' }}
              />
            </div>
          </div>
        </div>

        {/* Project Slides — stacked absolutely, one visible at a time */}
        {projects.map((project, i) => (
          <div
            key={project.title}
            ref={(el) => (slidesRef.current[i] = el)}
            className="absolute inset-0 flex items-center justify-center px-8 md:px-20 lg:px-32"
          >
            {/* Background accent glow per project */}
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[160px] opacity-15"
              style={{ backgroundColor: project.accent }}
            />

            {/* Giant watermark index */}
            <div
              className="pointer-events-none absolute right-12 md:right-24 top-1/2 -translate-y-1/2 text-[16rem] md:text-[22rem] font-black leading-none opacity-[0.03] select-none"
              style={{ color: project.accent, fontFamily: 'Outfit, sans-serif' }}
            >
              {project.index}
            </div>

            {/* Content Grid */}
            <div className="relative z-10 w-full max-w-6xl grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* LEFT: Main Text Content */}
              <div className="space-y-6">
                {/* Category */}
                <div data-anim>
                  <span
                    className="inline-block rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-wider"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      color: project.accent,
                      borderColor: `${project.accent}35`,
                      backgroundColor: `${project.accent}12`,
                    }}
                  >
                    {project.category}
                  </span>
                </div>

                {/* Title */}
                <h3
                  data-anim
                  className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1]"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  {project.title}
                </h3>

                {/* Description */}
                <p
                  data-anim
                  className="text-white/60 text-sm sm:text-base leading-relaxed max-w-lg"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {project.description}
                </p>

                {/* Tech Stack Tags */}
                <div data-anim className="flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-semibold text-white/80"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div data-anim className="flex items-center gap-4 pt-2">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 bg-white/[0.04] text-white text-sm font-semibold hover:border-amber-400/40 hover:text-amber-300 transition-all duration-300"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      <FolderGit2 size={18} />
                      <span>Source Code</span>
                    </a>
                  ) : (
                    <span
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 bg-white/[0.02] text-slate-500 text-sm font-semibold cursor-not-allowed"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      <FolderGit2 size={18} />
                      <span>Private Repo</span>
                    </span>
                  )}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold text-slate-950 text-sm transition-all duration-300 hover:scale-105"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        backgroundColor: project.accent,
                        boxShadow: `0 10px 30px -8px ${project.accent}`,
                      }}
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={16} />
                    </a>
                  ) : (
                    <span
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 bg-white/[0.02] text-slate-500 text-sm font-semibold"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      <span>Internal LAN</span>
                    </span>
                  )}
                </div>
              </div>

              {/* RIGHT: Highlights List */}
              <div className="space-y-5">
                {project.highlights.map((item, idx) => (
                  <div
                    key={item}
                    data-anim
                    className="flex items-start gap-4 group"
                  >
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                      style={{
                        backgroundColor: `${project.accent}15`,
                        border: `1px solid ${project.accent}30`,
                      }}
                    >
                      <CheckCircle2 size={16} style={{ color: project.accent }} />
                    </div>
                    <div>
                      <p
                        className="text-white/85 text-sm sm:text-base font-medium leading-snug"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        {item}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
