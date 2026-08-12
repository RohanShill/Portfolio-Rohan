import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiGithub, FiLinkedin, FiMail, FiSend, FiMapPin } from 'react-icons/fi'

gsap.registerPlugin(ScrollTrigger)

const socialLinks = [
  {
    name: 'GitHub',
    icon: FiGithub,
    url: 'https://github.com/RohanShill',
    color: '#e5e5e5',
    handle: '@RohanShill',
  },
  {
    name: 'LinkedIn',
    icon: FiLinkedin,
    url: 'https://www.linkedin.com/in/rohanshill/',
    color: '#0A66C2',
    handle: 'Rohan Shill',
  },
  {
    name: 'Email',
    icon: FiMail,
    url: 'mailto:rohanshill@gmail.com',
    color: '#F97316',
    handle: 'rohanshill@gmail.com',
  },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const dividerRef = useRef(null)
  const contentRef = useRef(null)
  const cardsRef = useRef([])
  const formRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading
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
        width: 0,
        duration: 1,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })

      // Content fade up
      if (contentRef.current) {
        gsap.from(contentRef.current, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 88%',
          },
        })
      }

      // Social cards stagger
      cardsRef.current.forEach((card, i) => {
        if (!card) return
        gsap.from(card, {
          y: 50,
          opacity: 0,
          scale: 0.9,
          duration: 0.7,
          delay: i * 0.12,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
          },
        })
      })

      // Form elements
      if (formRef.current) {
        const formElements = formRef.current.querySelectorAll('.form-field')
        gsap.from(formElements, {
          x: 50,
          opacity: 0,
          stagger: 0.1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 85%',
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-28 md:py-36 overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-warm-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-warm-400 text-sm font-medium tracking-[0.3em] uppercase mb-3 font-[Outfit]">
            Let&apos;s connect
          </p>
          <h2
            ref={headingRef}
            className="text-4xl md:text-5xl lg:text-6xl font-[Outfit] font-bold text-white mb-4"
          >
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div ref={dividerRef} className="section-divider mx-auto mb-6" />
          <p ref={contentRef} className="text-white/40 text-base md:text-lg max-w-xl mx-auto">
            I&apos;m always excited to connect with fellow developers, discuss new opportunities, or just
            chat about tech. Let&apos;s build something amazing together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Left: Social Cards */}
          <div className="space-y-4">
            {socialLinks.map((link, i) => {
              const Icon = link.icon
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  ref={(el) => (cardsRef.current[i] = el)}
                  className="group flex items-center gap-5 p-5 glass-card rounded-2xl glow-border hover:border-warm-400/25 transition-all duration-500 cursor-pointer"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                    style={{
                      backgroundColor: `${link.color}15`,
                      border: `1px solid ${link.color}25`,
                    }}
                  >
                    <Icon size={22} style={{ color: link.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-sm font-[Outfit]">{link.name}</p>
                    <p className="text-white/40 text-sm truncate">{link.handle}</p>
                  </div>
                  <FiSend
                    className="text-white/20 group-hover:text-warm-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                    size={18}
                  />
                </a>
              )
            })}

            {/* Location card */}
            <div className="flex items-center gap-5 p-5 glass-card rounded-2xl glow-border">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-warm-500/10 border border-warm-500/20">
                <FiMapPin size={22} className="text-warm-400" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm font-[Outfit]">Location</p>
                <p className="text-white/40 text-sm">India 🇮🇳</p>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div
            ref={formRef}
            className="glass-card rounded-2xl glow-border p-8"
          >
            <h3 className="text-xl font-[Outfit] font-semibold text-white mb-6">
              Send me a message
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                // Form submission placeholder
              }}
              className="space-y-4"
            >
              <div className="form-field">
                <label className="block text-white/40 text-sm mb-1.5 font-medium">Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white/80 text-sm placeholder-white/20 focus:outline-none focus:border-warm-400/30 focus:shadow-[0_0_20px_rgba(249,115,22,0.1)] transition-all duration-300"
                />
              </div>
              <div className="form-field">
                <label className="block text-white/40 text-sm mb-1.5 font-medium">Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white/80 text-sm placeholder-white/20 focus:outline-none focus:border-warm-400/30 focus:shadow-[0_0_20px_rgba(249,115,22,0.1)] transition-all duration-300"
                />
              </div>
              <div className="form-field">
                <label className="block text-white/40 text-sm mb-1.5 font-medium">Message</label>
                <textarea
                  rows={4}
                  placeholder="What's on your mind?"
                  className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white/80 text-sm placeholder-white/20 focus:outline-none focus:border-warm-400/30 focus:shadow-[0_0_20px_rgba(249,115,22,0.1)] transition-all duration-300 resize-none"
                />
              </div>
              <button
                type="submit"
                className="form-field group w-full py-3.5 bg-gradient-to-r from-warm-500 to-warm-600 text-white font-semibold rounded-xl hover:shadow-[0_0_40px_rgba(249,115,22,0.25)] transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                Send Message
                <FiSend className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300" size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
