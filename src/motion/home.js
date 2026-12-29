import { travel } from './travel'
import { walk } from './walk'

// Everything that moves on the home page. Returns a function that switches it all off
export function homeMotion() {
  const stops = [travel(), walk()]
  const all = (q) => [...document.querySelectorAll(q)]
  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  const vines = all('.vine'),
    aim = all('.vine .aim'),
    spots = all('.vine .spot'),
    way = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ]
  const clamp = (x) => Math.min(1, Math.max(0, x))
  const play = (el) => {
    el.classList.remove('wait', 'hey')
    el.getBoundingClientRect()
    el.classList.add('go')
    clearTimeout(el.done)
    el.done = setTimeout(
      () => {
        el.classList.remove('go')
        if (el.classList.contains('draw')) hey(el)
      },
      el.classList.contains('ciao') ? 3400 : 2700,
    )
  }
  // A short reaction that starts and ends at rest, so nothing jumps
  const hey = (el) => {
    if (calm.matches || el.closest('.intro') || /\b(wait|go|hey)\b/.test(el.getAttribute('class'))) return
    el.classList.add('hey')
    el.done = setTimeout(() => el.classList.remove('hey'), 2000)
  }
  // The vine scene follows the scroll with a little give
  let queued = 0,
    p = 0,
    was = 0
  const scan = (now) => {
    queued = 0
    const vine = vines.find((v) => v.clientHeight || v.getBoundingClientRect().height)
    if (!vine) return
    const b = vine.getBoundingClientRect(),
      to = calm.matches ? 1 : clamp((innerHeight * 0.95 - b.top) / (innerHeight * 0.2 + b.height * 0.75))
    p = calm.matches ? 1 : p + (to - p) * (1 - Math.exp(-Math.min(50, now - was || 16) / 110))
    was = now
    if (Math.abs(to - p) < 0.0015) p = to
    const near = clamp(p / 0.6),
      k = 1 - near * near * (3 - 2 * near),
      back = (x) => {
        x = clamp(x)
        return 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2
      }
    aim.forEach((a, i) => {
      a.style.transform = `translate(${way[i % 4][0] * 60 * k}px, ${way[i % 4][1] * 60 * k}px)`
    })
    spots.forEach((s, i) => {
      s.style.transform = `scale(${back((p - 0.55 - (i % 5) * 0.07) / 0.15)})`
    })
    if (p !== to) queued = requestAnimationFrame(scan)
  }
  const onScroll = () => {
    if (!queued) {
      was = performance.now()
      queued = requestAnimationFrame(scan)
    }
  }
  addEventListener('scroll', onScroll, { passive: true, capture: true })
  addEventListener('resize', onScroll)
  scan(performance.now())
  const still = () => {
    all('.wait, .go, .hey').forEach((el) => el.classList.remove('wait', 'go', 'hey'))
    scan(performance.now())
  }
  calm.addEventListener('change', still)
  const seen = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting && e.target.classList.contains('wait')) play(e.target)
      }),
    { threshold: 0.35 },
  )
  const rest = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('off', !e.isIntersecting)))
  all('.an').forEach((el) => {
    if (!calm.matches && el.getBoundingClientRect().top > innerHeight * 0.8) el.classList.add('wait')
    seen.observe(el)
  })
  all('.alive').forEach((el) => rest.observe(el))
  // Once the opening is over its rules go away, so a reaction can never set it off again
  const opening = setTimeout(() => all('.intro').forEach((el) => el.classList.remove('intro')), 4000)
  all('.an, .fig').forEach((el) => {
    el.addEventListener('pointerenter', () => hey(el))
    el.addEventListener('click', () => hey(el))
  })
  return () => {
    clearTimeout(opening)
    cancelAnimationFrame(queued)
    stops.forEach((f) => f())
    removeEventListener('scroll', onScroll, { capture: true })
    removeEventListener('resize', onScroll)
    calm.removeEventListener('change', still)
    seen.disconnect()
    rest.disconnect()
  }
}
