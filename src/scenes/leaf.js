import * as T from 'three'

export function leaf({ root, ink, rod, black, clamp, mix, soft, spring, story }) {
  const V = (x, y, z = 0) => new T.Vector3(x, y, z),
    all = new T.Group(),
    k = 0.0118
  const half = [
    [0, 105],
    [14, 78],
    [30, 76],
    [30, 50],
    [50, 66],
    [64, 60],
    [96, 66],
    [88, 44],
    [94, 28],
    [70, 12],
    [52, 4],
    [74, -10],
    [78, -28],
    [92, -48],
    [66, -52],
    [52, -66],
    [34, -54],
    [14, -44],
    [0, -30],
  ]
  // The blade bends in the shader; the spots follow the same curve here
  const uT = { value: 0 },
    uCurl = { value: 0.16 }
  const bend = (m) => {
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uT = uT
      sh.uniforms.uCurl = uCurl
      sh.vertexShader =
        'uniform float uT;\nuniform float uCurl;\n' +
        sh.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\nfloat reach = abs(position.x);\ntransformed.z += reach * reach * (uCurl + 0.07 * sin(uT * 1.5 - reach * 2.6 + position.y * 1.7));',
        )
    }
    return m
  }
  const lift = (x, y) => {
    const d = Math.abs(x)
    return d * d * (uCurl.value + 0.07 * Math.sin(uT.value * 1.5 - d * 2.6 + y * 1.7))
  }
  const vein = bend(black.clone()),
    leaf = new T.Group(),
    sides = [],
    spots = []
  ;[1, -1].forEach((s) => {
    const g = new T.Group(),
      sh = new T.Shape(half.map(([x, y]) => new T.Vector2(x * k * s, y * k)))
    const geo = new T.ExtrudeGeometry(sh, { depth: 0.06, bevelEnabled: false })
    geo.translate(0, 0, -0.03)
    g.add(ink(geo, story ? '#fff' : '#FBD9CB', { w: 0.02, bend }))
    ;[
      [62, 42],
      [58, -38],
      [30, 62],
    ].forEach(([x, y], i) => g.add(rod(V(0, i === 1 ? -0.3 : -0.26 + (i === 2 ? 0.5 : 0)), V(x * k * s, y * k), 0.045, vein)))
    ;(s > 0
      ? [
          [26, 44, 9],
          [46, -10, 11],
          [30, -44, 6],
        ]
      : [
          [34, 2, 8],
          [22, 52, 6],
          [60, 48, 7],
        ]
    ).forEach(([x, y, r]) => {
      const d = new T.Group(),
        disc = (q, h, m) => {
          const c = new T.Mesh(new T.CylinderGeometry(q * k, q * k, h, 24), m)
          c.rotation.x = Math.PI / 2
          c.userData.moves = true
          d.add(c)
          return c
        }
      disc(r, 0.12, black)
      const glow = disc(r * 0.68, 0.15, new T.MeshBasicMaterial({ color: '#EC662E' }))
      d.position.set(x * k * s, y * k, 0)
      g.add(d)
      const it = { d, glow, x: x * k * s, y: y * k, lit: -1 }
      if (story) {
        it.col = new T.Group()
        it.col.add(ink(new T.CylinderGeometry(r * k * 0.75, r * k * 0.75, r * 0.085, 20).translate(0, r * 0.0425, 0), '#EC662E', { w: 0.016 }))
        it.col.rotation.x = Math.PI / 2
        g.add(it.col)
      }
      spots.push(it)
    })
    sides.push([g, s])
    leaf.add(g)
  })
  leaf.add(rod(V(0, -0.36), V(0, 1.02), 0.06))
  const stem = new T.QuadraticBezierCurve3(V(0, -0.34), V(0.06, -1), V(-0.22, -1.45, 0.1))
  leaf.add(new T.Mesh(new T.TubeGeometry(stem, 16, 0.05, 8), black))
  all.add(leaf)
  const bunch = new T.Group()
  if (!story) {
    const ball = new T.SphereGeometry(0.2, 24, 16)
    ;[5, 6, 5, 4, 3, 1].forEach((n, row) => {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + row * 0.7,
          r = n === 1 ? 0 : 0.1 + n * 0.055,
          b = ink(ball, '#fff', { w: 0.018, edges: false })
        b.position.set(Math.cos(a) * r, -0.7 - row * 0.36, Math.sin(a) * r)
        bunch.add(b)
      }
    })
    bunch.add(rod(V(0, -0.65), V(0.05, 0), 0.05))
    bunch.position.set(1.15, 1.43, -0.35)
    all.add(bunch)
  }
  const frame = new T.Group(),
    a = 1.38,
    c = 0.36
  ;[
    [-1, 1],
    [1, 1],
    [1, -1],
    [-1, -1],
  ].forEach(([x, y]) => {
    frame.add(rod(V(x * a, y * a), V(x * (a - c), y * a), 0.045))
    frame.add(rod(V(x * a, y * a), V(x * a, y * (a - c)), 0.045))
  })
  const bar = rod(V(-a, 0), V(a, 0), 0.028)
  bar.userData.moves = true
  frame.add(bar)
  all.add(frame)
  leaf.position.set(story ? 0 : -0.55, 0.12, story ? 0 : 0.35)
  frame.position.set(story ? 0 : -0.55, 0.05, story ? 0.5 : 0.85)
  // The filters of the network: three grids, smaller and smaller
  const nets = []
  if (story)
    [
      [2.3, 4, 0.75],
      [1.65, 3, 1.3],
      [1, 2, 1.8],
    ].forEach(([w, n, z]) => {
      const g = new T.Group(),
        step = w / n
      for (let i = 0; i <= n; i++) {
        const q = -w / 2 + i * step
        g.add(rod(V(q, -w / 2), V(q, w / 2), 0.02))
        g.add(rod(V(-w / 2, q), V(w / 2, q), 0.02))
      }
      const tile = new T.Mesh(new T.BoxGeometry(step, step, 0.03), new T.MeshBasicMaterial({ color: '#EC662E' }))
      g.add(tile)
      g.position.set(0, 0.1, z)
      all.add(g)
      nets.push({ g, tile, n, step })
    })
  root.add(all)
  const cell = (n, i) => {
    const r = Math.floor(i / n) % n,
      q = i % n
    return [r % 2 ? n - 1 - q : q, r]
  }
  let sweep = -1,
    swing = 0,
    sv = 0,
    was = null
  const tick = (s) => {
    const t = s.time,
      open = story ? 1 : spring(t / 1.35),
      w = story ? [0, 1, 2, 3].map(s.w) : null
    uT.value = t
    uCurl.value = mix(0.75, 0.16, clamp(open))
    sides.forEach(([g, q]) => {
      g.rotation.y = -q * (mix(1.53, 0.3, open) + (s.calm ? 0 : Math.sin(t * 1.1) * 0.04))
    })
    leaf.rotation.z = s.calm ? 0 : Math.sin(t * 0.8) * 0.03
    // Stem and grapes trail behind the turn
    if (s.dt) {
      const turn = was === null ? 0 : (s.yaw - was) / s.dt
      sv += (-60 * swing - 5 * sv - 16 * Math.max(-4, Math.min(4, turn))) * s.dt
      swing += sv * s.dt
    }
    was = s.yaw
    bunch.rotation.z = swing * 0.35 + (s.calm ? 0 : Math.sin(t * 0.9 + 1) * 0.025)
    bunch.rotation.x = swing * 0.15
    bunch.scale.setScalar(Math.max(0.001, spring((t - 0.35) / 0.9)))
    // The frame locks on, then reads the leaf from top to bottom
    const lock = story ? spring(Math.max(w[0], w[3])) : spring((t - 1) / 0.75)
    frame.scale.setScalar(mix(story ? 1.5 : 2.7, 1, lock))
    frame.visible = story ? Math.max(w[0], w[3]) > 0.02 : t > 0.9
    const u = s.calm ? 2 : ((t - (story ? 0.4 : 1.75)) % 8) / 2,
      y = mix(1.25, -1.25, soft(u))
    bar.visible = u > 0 && u < 1
    bar.position.y = y
    bar.scale.y = Math.max(0.01, Math.min(1, u * 9, (1 - u) * 9))
    spots.forEach((p) => {
      if (s.calm) p.lit = 0
      else if (bar.visible && (!story || w[0] > 0.5 || w[3] > 0.5) && y < p.y && sweep >= p.y) p.lit = t
      const age = p.lit < 0 ? -1 : t - p.lit,
        pop = age < 0 ? 0 : 0.55 * Math.exp(-age * 4) * Math.cos(age * 9)
      p.d.position.z = lift(p.x, p.y)
      p.d.scale.set(1 + pop, 1 + pop, 1)
      const on = Math.max(age < 0 ? 0 : spring(age / 0.4), story ? w[1] : 0)
      p.glow.scale.set(Math.max(0.001, on), 1, Math.max(0.001, on))
      if (p.col) {
        p.col.position.set(p.x, p.y, p.d.position.z + 0.05)
        p.col.visible = w[1] > 0.02
        p.col.scale.set(1, Math.max(0.001, spring(w[1] * 1.6 - (p.y + 0.8) * 0.3)), 1)
      }
    })
    sweep = bar.visible ? y : 9
    nets.forEach(({ g, tile, n, step }, i) => {
      const on = spring(w[2] * 1.7 - i * 0.3)
      g.visible = w[2] > 0.02 && on > 0.01
      g.scale.setScalar(Math.max(0.001, on))
      g.position.z = [0.75, 1.3, 1.8][i] * clamp(on)
      const beat = s.calm ? 1 : t * 1.7 - i * 0.35,
        f = Math.floor(Math.max(0, beat)),
        e = soft((beat - f) * 1.8),
        A = cell(n, f),
        B = cell(n, f + 1)
      tile.position.set((mix(A[0], B[0], e) - (n - 1) / 2) * step, ((n - 1) / 2 - mix(A[1], B[1], e)) * step, 0)
    })
  }
  const views = story
    ? [
        { yaw: -0.15, pitch: 0.05, zoom: 1, at: [0, 0, 0] },
        { yaw: -0.85, pitch: 0.3, zoom: 1.05, at: [0, 0, 0.25] },
        { yaw: 0.85, pitch: 0.16, zoom: 0.92, at: [0, 0.05, 0.75] },
        { yaw: Math.PI * 2 - 0.2, pitch: 0.05, zoom: 1, at: [0, 0, 0] },
      ]
    : [{ yaw: -0.2, pitch: 0.08, zoom: 1, at: [0, 0, 0] }]
  return { views, swing: story ? 0.12 : 0.28, far: story ? 7.6 : 9.2, fit: 1.05, tick }
}
