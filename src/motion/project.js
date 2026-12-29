import { stage } from '../scenes/stage'
import { travel } from './travel'

// The two 3D scenes and the drawings of a project page. `build` makes the object (leaf or tractor)
export function projectMotion(build) {
  const [first, second] = document.querySelectorAll('canvas')
  const stops = [travel()]
  // Letters and text paint first, the 3D follows right after
  const soon = setTimeout(() => {
    stops.push(stage(first, build))
  }, 40)
  // The second scene waits until the opening has settled, or until you are close to it
  let built = false,
    later = 0
  const rest = () => {
    if (built) return
    built = true
    clearTimeout(later)
    near.disconnect()
    stops.push(stage(second, build, [...document.querySelectorAll('.step')]))
  }
  const near = new IntersectionObserver(
    (es) => {
      if (es.some((e) => e.isIntersecting)) rest()
    },
    { rootMargin: '60px 0px' },
  )
  near.observe(second)
  later = setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(rest, { timeout: 1500 }) : rest()), 2600)
  stops.push(() => {
    built = true
    clearTimeout(soon)
    clearTimeout(later)
    near.disconnect()
  })
  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  const play = (el) => {
    clearTimeout(el.done)
    el.classList.remove('wait')
    el.getBoundingClientRect()
    el.classList.add('go')
    el.done = setTimeout(() => {
      el.classList.remove('go')
      hey(el)
    }, 2600)
  }
  const hey = (el) => {
    if (calm.matches || /\b(wait|go|hey)\b/.test(el.getAttribute('class'))) return
    el.classList.add('hey')
    el.done = setTimeout(() => el.classList.remove('hey'), 2000)
  }
  const seen = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        e.target.classList.toggle('off', !e.isIntersecting)
        if (e.intersectionRatio >= 0.35 && e.target.classList.contains('wait')) play(e.target)
      }),
    { threshold: [0, 0.35] },
  )
  document.querySelectorAll('.an').forEach((el) => {
    if (!calm.matches && el.getBoundingClientRect().top > innerHeight * 0.8) el.classList.add('wait')
    seen.observe(el)
    el.addEventListener('pointerenter', () => hey(el))
  })
  return () => {
    stops.forEach((f) => f())
    seen.disconnect()
  }
}
