import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Split text into individual characters wrapped in spans
export function splitTextToChars(element) {
  if (!element) return []
  const text = element.textContent
  element.textContent = ''
  const chars = text.split('').map((char) => {
    const span = document.createElement('span')
    span.textContent = char === ' ' ? '\u00A0' : char
    span.style.display = 'inline-block'
    span.style.opacity = '0'
    element.appendChild(span)
    return span
  })
  return chars
}

// Split text into words
export function splitTextToWords(element) {
  if (!element) return []
  const text = element.textContent
  element.textContent = ''
  const words = text.split(' ').map((word, i, arr) => {
    const span = document.createElement('span')
    span.textContent = word
    span.style.display = 'inline-block'
    span.style.opacity = '0'
    if (i < arr.length - 1) {
      const space = document.createElement('span')
      space.innerHTML = '&nbsp;'
      space.style.display = 'inline-block'
      element.appendChild(span)
      element.appendChild(space)
    } else {
      element.appendChild(span)
    }
    return span
  })
  return words
}

// Animate chars with stagger
export function animateChars(chars, options = {}) {
  const defaults = {
    y: 60,
    opacity: 0,
    rotateX: -40,
    duration: 0.8,
    stagger: 0.03,
    ease: 'power3.out',
    delay: 0,
  }
  const config = { ...defaults, ...options }
  return gsap.from(chars, {
    y: config.y,
    opacity: config.opacity,
    rotateX: config.rotateX,
    duration: config.duration,
    stagger: config.stagger,
    ease: config.ease,
    delay: config.delay,
  })
}

// Fade up animation with scroll trigger
export function fadeUpOnScroll(elements, trigger, options = {}) {
  const defaults = {
    y: 60,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    ease: 'power3.out',
    start: 'top 85%',
  }
  const config = { ...defaults, ...options }
  return gsap.from(elements, {
    y: config.y,
    opacity: config.opacity,
    duration: config.duration,
    stagger: config.stagger,
    ease: config.ease,
    scrollTrigger: {
      trigger: trigger,
      start: config.start,
      toggleActions: 'play none none none',
    },
  })
}

// Counter animation
export function animateCounter(element, endValue, options = {}) {
  const defaults = {
    duration: 2.5,
    ease: 'power2.out',
  }
  const config = { ...defaults, ...options }
  const obj = { val: 0 }
  return gsap.to(obj, {
    val: endValue,
    duration: config.duration,
    ease: config.ease,
    onUpdate: () => {
      if (element) element.textContent = Math.floor(obj.val)
    },
  })
}

// Magnetic effect for elements
export function addMagneticEffect(element, strength = 0.3) {
  if (!element) return

  const handleMove = (e) => {
    const rect = element.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    gsap.to(element, {
      x: x * strength,
      y: y * strength,
      duration: 0.3,
      ease: 'power2.out',
    })
  }

  const handleLeave = () => {
    gsap.to(element, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.5)',
    })
  }

  element.addEventListener('mousemove', handleMove)
  element.addEventListener('mouseleave', handleLeave)

  return () => {
    element.removeEventListener('mousemove', handleMove)
    element.removeEventListener('mouseleave', handleLeave)
  }
}

// Parallax effect
export function createParallax(element, speed = 0.5) {
  return gsap.to(element, {
    y: () => speed * 100,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  })
}
