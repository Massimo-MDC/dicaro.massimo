// Massimo walks to the trade you point at. The legs follow the ground he covers, so the feet never skate
export function walk() {
  const calm = matchMedia('(prefers-reduced-motion: reduce)'),
    small = matchMedia('(max-width: 760px)')
  const svg = document.querySelector('.work'),
    pan = document.querySelector('.pan'),
    me = svg.querySelector('.me'),
    jobs = [...document.querySelectorAll('.job')],
    stops = [...svg.querySelectorAll('.st')]
  const j = {}
  svg.querySelectorAll('[data-j]').forEach((e) => (j[e.dataset.j] ??= []).push(e))
  const turn = (n, a) => j[n].forEach((e) => e.setAttribute('transform', `rotate(${a.toFixed(2)})`))
  const X = (i) => 336 * i + 66,
    rad = Math.PI / 180,
    clamp = (x) => Math.min(1, Math.max(0, x))
  let x = X(0),
    v = 0,
    goal = 0,
    ph = 0,
    amp = 0,
    up = 1,
    side = 1,
    raf = 0,
    last = 0,
    seen = false,
    begun = false,
    tour = false,
    timer = 0,
    there = true
  const pose = (t) => {
    const A = 27 * amp,
      leg = (n, p) => {
        const th = -A * Math.sin(p),
          k = (4 + 46 * Math.max(0, Math.cos(p)) ** 1.4) * amp,
          sum = th + k
        turn(n + 't', th)
        turn(n + 's', k)
        turn(n + 'f', -sum * (Math.cos(p) > 0 ? 0.55 : 1))
        return 88 * Math.cos(th * rad) + 112 * Math.cos(sum * rad)
      }
    const low = Math.max(leg('a', ph), leg('b', ph + Math.PI)),
      sw = Math.sin(ph) * amp
    j.body[0].setAttribute('transform', `translate(0 ${(200 - low).toFixed(2)}) rotate(${(3 * amp).toFixed(2)} 150 372)`)
    turn('au', 10 + 30 * sw - 6 * amp)
    turn('al', -10 - 16 * amp)
    const w = up * up * (3 - 2 * up),
      sway = up > 0.98 && !calm.matches ? Math.sin(t / 520) * 3 : 0
    turn('bu', -16 - 26 * sw - (72 + sway) * w)
    turn('bl', -8 - 14 * amp - (34 + sway) * w)
    me.setAttribute('transform', `translate(${x.toFixed(2)} 0) scale(${side.toFixed(3)} 1)`)
    if (small.matches) pan.style.transform = `translateX(${(-Math.min(1008, Math.max(0, x - 66)) / 13.44).toFixed(3)}%)`
    else pan.style.transform = ''
  }
  const mark = () =>
    jobs.forEach((e, i) => {
      e.classList.toggle('on', i === goal)
      e.querySelector('button').setAttribute('aria-pressed', i === goal)
    })
  const arrived = () => {
    there = true
    const s = stops[goal]
    if (!calm.matches && !s.classList.contains('hey')) {
      s.classList.add('hey')
      setTimeout(() => s.classList.remove('hey'), 2000)
    }
    if (tour) {
      if (goal < 3)
        timer = setTimeout(() => {
          if (tour) go(goal + 1)
        }, 1700)
      else tour = false
    }
  }
  const loop = (now) => {
    raf = 0
    const dt = Math.min(0.04, (now - last) / 1000 || 0)
    last = now
    const d = X(goal) - x,
      dir = Math.sign(d) || 1,
      far = Math.abs(d)
    const want = far < 0.5 ? 0 : dir * Math.min(330, Math.sqrt(2 * 620 * far) + 4),
      was = x
    v += Math.max(-900 * dt, Math.min(900 * dt, want - v))
    if (Math.sign(v) === dir && Math.abs(v) > Math.abs(want)) v = want
    x += v * dt
    if (Math.abs(v) < 130 && (Math.abs(X(goal) - x) < 0.7 || Math.sign(X(goal) - x) !== Math.sign(d))) {
      x = X(goal)
      v = 0
    }
    ph += (Math.abs(x - was) * 2 * Math.PI) / 190
    amp += (clamp(Math.abs(v) / 200) - amp) * (1 - Math.exp(-dt * 12))
    const home = x === X(goal)
    up += ((home ? 1 : 0) - up) * (1 - Math.exp(-dt * (home ? 7 : 12)))
    const face = home ? 1 : dir
    side += Math.max(-dt * 9, Math.min(dt * 9, face - side))
    if (home && !there) arrived()
    pose(now)
    if (seen) wake()
  }
  const wake = () => {
    if (!raf && !calm.matches) raf = requestAnimationFrame(loop)
  }
  const go = (i) => {
    if (i !== goal) {
      goal = i
      there = false
      mark()
    }
    clearTimeout(timer)
    if (calm.matches) {
      x = X(i)
      v = amp = 0
      up = 1
      side = 1
      there = true
      pose(0)
    } else wake()
  }
  const pick = (i) => {
    tour = false
    begun = true
    go(i)
  }
  jobs.forEach((e, i) => {
    e.querySelector('button').addEventListener('click', () => pick(i))
    e.addEventListener('pointerenter', (ev) => {
      if (ev.pointerType === 'mouse') pick(i)
    })
  })
  stops.forEach((e, i) => {
    e.addEventListener('pointerenter', (ev) => {
      if (ev.pointerType === 'mouse') pick(i)
    })
    e.addEventListener('click', () => pick(small.matches && i === goal ? (i + 1) % 4 : i))
  })
  if (!calm.matches && svg.getBoundingClientRect().top > innerHeight * 0.8) {
    x = -230
    there = false
    up = 0
  }
  pose(0)
  mark()
  const io = new IntersectionObserver(
    (es) => {
      const e = es[es.length - 1]
      seen = e.isIntersecting && (begun || e.intersectionRatio > 0.4)
      if (seen && !begun) {
        begun = true
        tour = !small.matches
      }
      if (seen) {
        last = performance.now()
        wake()
      }
    },
    { threshold: [0, 0.45] },
  )
  io.observe(svg.closest('.stage'))
  const still = () => {
      if (calm.matches) go(goal)
      else wake()
    },
    fit = () => pose(performance.now())
  calm.addEventListener('change', still)
  small.addEventListener('change', fit)
  return () => {
    seen = false
    cancelAnimationFrame(raf)
    clearTimeout(timer)
    io.disconnect()
    calm.removeEventListener('change', still)
    small.removeEventListener('change', fit)
  }
}
