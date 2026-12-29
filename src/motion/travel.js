import { LANGS } from '../lang'

// Leaving for another page: the drawing you pressed grows into the next page's opening
export function travel() {
  const veil = document.querySelector('.veil'),
    calm = matchMedia('(prefers-reduced-motion: reduce)')
  let cleared = false
  let left = null
  const lift = () => {
    if (left) left.style.visibility = ''
    veil.style.display = 'none'
    veil.getAnimations({ subtree: true }).forEach((a) => a.cancel())
  }
  const press = (e) => {
    const a = e.currentTarget
    if (cleared) {
      cleared = false
      return
    }
    if (calm.matches || !veil.animate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return
    e.preventDefault()
    e.stopPropagation()
    if (veil.style.display === 'block') return
    const to = a.getAttribute('href'),
      W = innerWidth,
      H = innerHeight,
      pic = a.closest('article') && a.closest('article').querySelector('[data-pic]')
    const page = Object.values(LANGS).flatMap((l) => Object.entries(l.paths)).find(([, path]) => path === to)?.[0]
    const paint = { vite: '#EC662E', terra: '#FBD9CB' }[page] || '#fff',
      b = pic ? pic.getBoundingClientRect() : { left: 0, top: H, right: W, bottom: H }
    const thing = veil.querySelector(`[data-to="${page}"]`),
      go = { duration: 640, easing: 'cubic-bezier(.6,0,.15,1)', fill: 'both' }
    veil.style.display = 'block'
    veil.querySelectorAll('svg').forEach((s) => {
      s.style.display = s === thing ? 'block' : 'none'
    })
    veil.animate(
      [
        { clipPath: `inset(${Math.max(0, b.top)}px ${W - b.right}px ${Math.max(0, H - b.bottom)}px ${b.left}px round 0px)` },
        { clipPath: 'inset(0px 0px 0px 0px round 0px)' },
      ],
      go,
    )
    veil.style.backgroundColor = paint
    if (thing) {
      const stage = Math.min(760, Math.max(440, W * 0.56)),
        h = stage * 0.7,
        w = (h * thing.viewBox.baseVal.width) / thing.viewBox.baseVal.height,
        k0 = Math.min(1, (W * 0.86) / w)
      thing.style.width = w + 'px'
      thing.style.height = h + 'px'
      const x = (W - w * k0) / 2,
        y = 68 + (stage - h * k0) / 2,
        from = pic && pic.querySelector('[data-fly]') && pic.querySelector('[data-fly]').getBoundingClientRect()
      left = from ? pic.querySelector('[data-fly]') : null
      const at = (px, py, k, q = 1) => `translate(${px}px, ${py}px) scale(${k * q}, ${k})`
      if (left) left.style.visibility = 'hidden'
      const start = from ? at(from.left, from.top, from.width / w) : at(x, H + 40, k0)
      const end = page === 'vite' ? at(x + w * k0 * 0.49, y, k0, 0.02) : at(W + 60, y, k0)
      thing.animate(
        [
          { transform: start, easing: 'cubic-bezier(.5,0,.2,1)' },
          { transform: at(x, y, k0), offset: 0.66, easing: 'cubic-bezier(.6,0,.9,.6)' },
          { transform: end },
        ],
        { duration: 860, fill: 'both' },
      )
    }
    setTimeout(
      () => {
        cleared = true
        a.click()
      },
      thing ? 870 : 560,
    )
    setTimeout(lift, 3200)
  }
  const links = [...document.querySelectorAll('a[href^="/"]:not([hreflang])')]
  links.forEach((a) => a.addEventListener('click', press))
  const back = (e) => {
    if (e.persisted) lift()
  }
  addEventListener('pageshow', back)
  return () => {
    links.forEach((a) => a.removeEventListener('click', press))
    removeEventListener('pageshow', back)
  }
}
