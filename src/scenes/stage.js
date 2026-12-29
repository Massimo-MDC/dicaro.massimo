import * as T from 'three'

// Ink-style 3D: flat colour, black contour and black edges, like the drawings.
// With steps, the page's scroll moves the object from one view to the next.
export function stage(canvas, build, steps) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  let gl
  try {
    gl = new T.WebGLRenderer({ canvas, alpha: true, antialias: true })
  } catch {
    gl = null
  }
  if (!gl) {
    document.documentElement.classList.remove('gl')
    return () => {}
  }
  canvas.parentNode.classList.add('is3d')
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(26, 1, 0.1, 100),
    root = new T.Group()
  scene.add(root)
  const black = new T.MeshBasicMaterial({ color: '#000' }),
    hull = new T.MeshBasicMaterial({ color: '#000', side: T.BackSide })
  black.userData.join = hull.userData.join = true
  const tins = {},
    paint = (c, own) => {
      if (tins[c] && !own) return tins[c]
      const m = new T.MeshBasicMaterial({ color: c, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })
      if (!own) {
        m.userData.join = true
        tins[c] = m
      }
      return m
    }
  const rod = (a, b, r, mat = black) => {
    const m = new T.Mesh(new T.CylinderGeometry(r, r, a.distanceTo(b), 6, mat === black ? 1 : 6), mat)
    m.position.copy(a).lerp(b, 0.5)
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.clone().sub(a).normalize())
    return m
  }
  // Cuts every triangle in four, so a flat shape can bend
  const finer = (geo, times) => {
    let p = Array.from((geo.index ? geo.toNonIndexed() : geo).attributes.position.array)
    for (; times > 0; times--) {
      const q = []
      for (let i = 0; i < p.length; i += 9) {
        const [a, b, c] = [0, 3, 6].map((k) => p.slice(i + k, i + k + 3)),
          mid = (u, v) => u.map((n, k) => (n + v[k]) / 2),
          ab = mid(a, b),
          bc = mid(b, c),
          ca = mid(c, a)
        q.push(...a, ...ab, ...ca, ...ab, ...b, ...bc, ...ca, ...bc, ...c, ...ab, ...bc, ...ca)
      }
      p = q
    }
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
    g.computeVertexNormals()
    return g
  }
  const ink = (geo, colour, o = {}) => {
    const w = o.w ?? 0.022,
      g = new T.Group(),
      sum = new Map(),
      bend = o.bend || ((m) => m),
      line = o.bend ? bend(black.clone()) : black
    if (o.edges !== false) {
      const e = new T.EdgesGeometry(geo, 35).attributes.position
      for (let i = 0; i < e.count; i += 2) g.add(rod(new T.Vector3().fromBufferAttribute(e, i), new T.Vector3().fromBufferAttribute(e, i + 1), w * 0.8, line))
    }
    if (o.bend) geo = finer(geo, 2)
    if (!o.bend) g.userData.still = true
    const p = geo.attributes.position,
      n = geo.attributes.normal,
      key = (i) => (Math.round(p.getX(i) * 1000) + 32768) * 4294967296 + (Math.round(p.getY(i) * 1000) + 32768) * 65536 + Math.round(p.getZ(i) * 1000) + 32768
    g.add(new T.Mesh(geo, o.bend ? bend(paint(colour, true)) : paint(colour)))
    const at = []
    for (let i = 0; i < p.count; i++) {
      const k = key(i)
      let v = sum.get(k)
      if (!v) sum.set(k, (v = new T.Vector3()))
      v.x += n.getX(i)
      v.y += n.getY(i)
      v.z += n.getZ(i)
      at.push(v)
    }
    const big = geo.clone(),
      q = big.attributes.position
    for (let i = 0; i < p.count; i++) {
      const d = at[i].clone()
      if (o.bend) d.z = 0
      d.normalize()
      q.setXYZ(i, p.getX(i) + d.x * w * 1.5, p.getY(i) + d.y * w * 1.5, p.getZ(i) + d.z * w * 1.5)
    }
    const rim = o.bend ? bend(hull.clone()) : hull
    if (o.bend) Object.assign(rim, { polygonOffset: true, polygonOffsetFactor: 4, polygonOffsetUnits: 4 })
    g.add(new T.Mesh(big, rim))
    return g
  }
  const clamp = (x) => Math.min(1, Math.max(0, x)),
    mix = (a, b, k) => a + (b - a) * k,
    soft = (x) => {
      x = clamp(x)
      return x * x * (3 - 2 * x)
    }
  const spring = (x) => {
    x = clamp(x)
    return 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2
  }
  const made = build({ root, ink, rod, black, clamp, mix, soft, spring, story: !!steps })
  // Join everything that never moves on its own, colour by colour, so a phone draws a few shapes instead of hundreds
  const groups = []
  root.traverse((o) => {
    if (o.isGroup && !o.userData.still) groups.push(o)
  })
  groups.forEach((g) => {
    const sets = new Map(),
      gone = []
    const take = (o, m) => {
      if (o.isMesh && o.material.userData.join && !o.userData.moves) {
        sets.set(o.material, [...(sets.get(o.material) || []), [o, m]])
        return true
      }
      return false
    }
    g.children.forEach((o) => {
      o.updateMatrix()
      if (take(o, o.matrix)) gone.push(o)
      else if (o.isGroup && o.userData.still) {
        o.children.forEach((c) => {
          c.updateMatrix()
          take(c, o.matrix.clone().multiply(c.matrix))
        })
        gone.push(o)
      }
    })
    gone.forEach((o) => g.remove(o))
    sets.forEach((bits, mat) => {
      let nv = 0,
        ni = 0
      bits.forEach(([o]) => {
        const q = o.geometry
        nv += q.attributes.position.count
        ni += q.index ? q.index.count : q.attributes.position.count
      })
      const pos = new Float32Array(nv * 3),
        idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni)
      let v = 0,
        k = 0
      bits.forEach(([o, m]) => {
        const a = o.geometry.attributes.position.array,
          ix = o.geometry.index,
          e = m.elements,
          n = a.length / 3
        for (let i = 0; i < n; i++) {
          const x = a[i * 3],
            y = a[i * 3 + 1],
            z = a[i * 3 + 2],
            w = (v + i) * 3
          pos[w] = e[0] * x + e[4] * y + e[8] * z + e[12]
          pos[w + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]
          pos[w + 2] = e[2] * x + e[6] * y + e[10] * z + e[14]
        }
        if (ix) for (let i = 0; i < ix.count; i++) idx[k++] = ix.array[i] + v
        else for (let i = 0; i < n; i++) idx[k++] = i + v
        v += n
      })
      const geo = new T.BufferGeometry()
      geo.setAttribute('position', new T.BufferAttribute(pos, 3))
      geo.setIndex(new T.BufferAttribute(idx, 1))
      g.add(new T.Mesh(geo, mat))
    })
  })
  // s is what each object reads to pose itself: time, turn, push of the finger, place in the story
  const s = { time: 0, dt: 0, yaw: 0, push: 0, held: false, calm: calm.matches, p: 0, w: (i) => clamp(1.25 - Math.abs(s.p - i) * 1.5) }
  let ratio = Math.min(devicePixelRatio || 1, 2),
    slow = 0,
    part = 1,
    odd = false,
    ox = 0,
    oy = 0,
    vy = 0,
    idle = 9,
    held = null,
    raf = 0,
    shown = true,
    last = 0
  const place = () => {
    const line = innerHeight * (innerWidth > 860 ? 0.5 : 0.74),
      c = steps.map((e) => {
        const b = e.getBoundingClientRect()
        return (b.top + b.bottom) / 2
      })
    let i = 0
    while (i < c.length - 1 && c[i + 1] <= line) i++
    return i === c.length - 1 ? i : i + soft((clamp((line - c[i]) / (c[i + 1] - c[i])) - 0.2) / 0.6)
  }
  const pose = () => {
    s.p = Math.max(0, s.p) || 0
    const v = made.views,
      i = Math.min(v.length - 1, Math.floor(s.p)),
      a = v[i],
      b = v[Math.min(v.length - 1, i + 1)],
      k = s.p - i
    s.yaw = mix(a.yaw, b.yaw, k) + ox + (s.calm ? 0 : Math.sin(s.time * 0.45) * made.swing)
    const zoom = mix(a.zoom, b.zoom, k)
    root.rotation.set(mix(a.pitch, b.pitch, k) + oy, s.yaw, 0)
    root.scale.setScalar(zoom)
    root.position
      .set(...a.at.map((n, j) => -mix(n, b.at[j], k)))
      .multiplyScalar(zoom)
      .applyEuler(root.rotation)
    made.tick(s)
  }
  const draw = () => {
    pose()
    gl.render(scene, cam)
  }
  const loop = (now) => {
    raf = 0
    // Mostly scrolled away: every other frame is enough
    if (part < 0.4 && !s.calm && !held && (odd = !odd)) {
      wake()
      return
    }
    const gap = now - last
    s.dt = Math.max(0, Math.min(0.05, gap / 1000 || 0))
    last = now
    s.calm = calm.matches
    s.held = !!held
    if (s.calm) {
      s.time = 60
      s.push = 0
      if (!held) ox = oy = 0
      if (steps) s.p = Math.round(place())
    } else {
      s.time += s.dt
      idle += s.dt
      if (steps) s.p += (place() - s.p) * (1 - Math.exp(-s.dt * 7))
      if (!held) {
        ox += vy * s.dt
        vy *= Math.exp(-s.dt * 3)
        if (idle > 0.9) {
          const back = Math.exp(-s.dt * 1.6 * soft((idle - 0.9) / 0.8))
          ox *= back
          oy *= back
        }
      }
    }
    // If this device cannot keep up, draw with fewer pixels before anything stutters
    if (!s.calm && part >= 0.4 && gap > 0 && gap < 200) {
      slow += ((gap > 21 ? 1 : 0) - slow) * 0.04
      if (slow > 0.5 && ratio > 1) {
        ratio = Math.max(1, ratio - 0.35)
        slow = 0
        size()
      }
    }
    draw()
    s.push *= Math.exp(-s.dt * 6)
    if (!s.calm) wake()
  }
  const wake = () => {
    if (!raf && shown) raf = requestAnimationFrame(loop)
  }
  const size = () => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    if (!w || !h) return
    gl.setPixelRatio(ratio)
    gl.setSize(w, h, false)
    cam.aspect = w / h
    cam.position.set(0, 0, made.far / Math.min(1, cam.aspect / made.fit))
    cam.updateProjectionMatrix()
    s.dt = 0
    draw()
  }
  const down = (e) => {
    held = { x: e.clientX, y: e.clientY, t: performance.now() }
    ox = Math.atan2(Math.sin(ox), Math.cos(ox))
    vy = 0
    idle = 0
    canvas.setPointerCapture(e.pointerId)
    canvas.style.cursor = 'grabbing'
    wake()
  }
  const move = (e) => {
    if (!held) return
    const dx = e.clientX - held.x,
      now = performance.now()
    ox += dx * 0.009
    vy = mix(vy, (dx * 0.009) / Math.max(0.008, (now - held.t) / 1000), 0.35)
    vy = Math.max(-9, Math.min(9, vy))
    s.push += dx * 0.01
    oy = Math.max(-0.6, Math.min(0.7, oy + (e.clientY - held.y) * 0.005))
    held = { x: e.clientX, y: e.clientY, t: now }
    idle = 0
    wake()
  }
  const up = () => {
    if (held && performance.now() - held.t > 90) vy = 0
    if (held) ox = Math.atan2(Math.sin(ox), Math.cos(ox))
    held = null
    idle = 0
    canvas.style.cursor = 'grab'
    wake()
  }
  const keys = (e) => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]
    if (!d) return
    e.preventDefault()
    if (calm.matches) {
      ox += d * 0.3
      draw()
      return
    }
    vy = d * 1.6
    s.push += d * 0.4
    idle = 0
    wake()
  }
  canvas.addEventListener('pointerdown', down)
  canvas.addEventListener('pointermove', move)
  canvas.addEventListener('pointerup', up)
  canvas.addEventListener('pointercancel', up)
  canvas.addEventListener('keydown', keys)
  calm.addEventListener('change', wake)
  addEventListener('scroll', wake, { passive: true, capture: true })
  const ro = new ResizeObserver(size)
  ro.observe(canvas)
  const io = new IntersectionObserver(
    (es) => {
      const e = es[es.length - 1],
        was = shown
      shown = e.isIntersecting
      part = e.intersectionRatio
      if (!was) last = performance.now()
      wake()
    },
    { threshold: [0, 0.2, 0.4, 0.6] },
  )
  io.observe(canvas)
  if (calm.matches) {
    s.time = 60
    if (steps) s.p = Math.round(place())
  }
  size()
  wake()
  return () => {
    shown = false
    cancelAnimationFrame(raf)
    ro.disconnect()
    io.disconnect()
    calm.removeEventListener('change', wake)
    removeEventListener('scroll', wake, { capture: true })
    gl.dispose()
  }
}
