import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function NameReveal() {
  const sectionRef = useRef(null)
  const rohanRef = useRef(null)
  const shillRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // "ROHAN" moves to the right on scroll
      gsap.to(rohanRef.current, {
        x: '30%',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })

      // "SHILL" moves to the left on scroll
      gsap.to(shillRef.current, {
        x: '-30%',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })

      // Center divider line scales in
      gsap.from(lineRef.current, {
        scaleX: 0,
        duration: 1.2,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-32 overflow-hidden select-none"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-warm-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 space-y-2 md:space-y-4">
        {/* ROHAN - starts slightly left, scrolls right */}
        <div className="overflow-hidden">
          <h2
            ref={rohanRef}
            className="text-[15vw] md:text-[12vw] font-[Outfit] font-black leading-none tracking-tighter text-center whitespace-nowrap"
            style={{
              WebkitTextStroke: '1.5px rgba(249, 115, 22, 0.25)',
              WebkitTextFillColor: 'transparent',
              transform: 'translateX(-15%)',
            }}
          >
            ROHAN
          </h2>
        </div>

        {/* Center line */}
        <div className="flex items-center justify-center px-8 md:px-20">
          <div
            ref={lineRef}
            className="w-full max-w-xs h-[1px] bg-gradient-to-r from-transparent via-warm-400/40 to-transparent"
          />
        </div>

        {/* SHILL - starts slightly right, scrolls left */}
        <div className="overflow-hidden">
          <h2
            ref={shillRef}
            className="text-[15vw] md:text-[12vw] font-[Outfit] font-black leading-none tracking-tighter text-center whitespace-nowrap gradient-text"
            style={{
              transform: 'translateX(15%)',
            }}
          >
            SHILL
          </h2>
        </div>
      </div>
    </section>
  )
}
