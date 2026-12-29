import * as T from 'three'

export function tractor({ root, ink, rod, black, clamp, mix, soft, spring, story }) {
  const V = (x, y, z = 0) => new T.Vector3(x, y, z),
    all = new T.Group(),
    body = new T.Group(),
    wheels = []
  const box = (w, h, d, x, y, z, c = '#fff', to = body) => {
    const m = ink(new T.BoxGeometry(w, h, d), c)
    m.position.set(x, y, z)
    to.add(m)
    return m
  }
  box(1.7, 0.62, 0.8, 0.75, 0.05, 0)
  box(0.12, 0.5, 0.66, 1.66, 0.03, 0, '#EC662E')
  ;[0.16, 0, -0.16].forEach((y) => {
    ;[0.41, -0.41].forEach((z) => body.add(rod(V(0.55, y + 0.06, z), V(1.35, y + 0.06, z), 0.02)))
  })
  ;[0.24, -0.24].forEach((z) => {
    const l = ink(new T.CylinderGeometry(0.1, 0.1, 0.08, 20), '#fff')
    l.rotation.z = Math.PI / 2
    l.position.set(1.76, 0.12, z)
    body.add(l)
  })
  box(1.15, 0.3, 1, -0.62, -0.2, 0)
  box(0.5, 0.16, 0.6, -0.72, 0.04, 0, '#EC662E')
  box(0.14, 0.62, 0.6, -1, 0.32, 0, '#EC662E')
  ;[
    [-1.1, 0.5],
    [-1.1, -0.5],
    [-0.12, 0.5],
    [-0.12, -0.5],
  ].forEach(([x, z]) => box(0.05, 1.75, 0.05, x, 0.78, z))
  box(1.4, 0.12, 1.3, -0.6, 1.7, 0)
  const pipe = ink(new T.CylinderGeometry(0.06, 0.06, 0.8, 14), '#000')
  pipe.position.set(0.95, 0.72, 0.2)
  body.add(pipe)
  body.add(rod(V(-0.1, 0.3), V(-0.28, 0.62), 0.03))
  const st = new T.Mesh(new T.TorusGeometry(0.17, 0.028, 8, 24), black)
  st.position.set(-0.29, 0.64, 0)
  st.rotation.set(0, Math.PI / 2 - 0.5, 0)
  body.add(st)
  // Massimo at the wheel, built from the same face as the drawings: U turns its units into this scene's
  const me = new T.Group(),
    U = 0.0052,
    jaw = [
      [-57, 0],
      [-56, 13],
      [-51, 23],
      [-40, 33],
      [-20, 41],
      [2, 43],
      [24, 42],
      [48, 34],
      [62, 18],
      [66, 0],
    ]
  const wide = (y) => {
    let i = 0
    while (i < jaw.length - 2 && jaw[i + 1][0] < y) i++
    const [a, r] = jaw[i],
      [b, q] = jaw[i + 1]
    return mix(r, q, clamp((y - a) / (b - a)))
  }
  const on = (u, v, out = 0) => {
    const r = wide(-v)
    return V((Math.sqrt(Math.max(0, r * r - u * u)) + out) * U, -v * U, -u * U)
  }
  const line = (pts, r, to = me) => {
    const c = new T.CatmullRomCurve3(pts),
      m = new T.Mesh(new T.TubeGeometry(c, pts.length * 4, r * U, 6), black)
    to.add(m)
    ;[pts[0], pts[pts.length - 1]].forEach((p) => {
      const e = new T.Mesh(new T.SphereGeometry(r * U, 8, 6), black)
      e.position.copy(p)
      to.add(e)
    })
  }
  const ball = (r, p, sx = 1, sy = 1, sz = 1, mat = black, to = me) => {
    const m = new T.Mesh(new T.SphereGeometry(r * U, r > 20 ? 20 : 10, r > 20 ? 14 : 8).scale(sx, sy, sz), mat)
    m.position.copy(p)
    to.add(m)
    return m
  }
  me.add(
    ink(
      new T.LatheGeometry(
        new T.SplineCurve(jaw.map(([y, r]) => new T.Vector2(r * U, y * U))).getPoints(30).map((p) => new T.Vector2(Math.max(0, p.x), p.y)),
        40,
      ),
      '#fff',
      { w: 0.014, edges: false },
    ),
  )
  ;[1, -1].forEach((k) => {
    const ear = ink(new T.SphereGeometry(11 * U, 16, 12).scale(0.7, 1.15, 0.6), '#fff', { w: 0.012, edges: false })
    ear.position.set(-2 * U, -13 * U, k * 44 * U)
    me.add(ear)
    const ring = new T.Mesh(new T.TorusGeometry(8.5 * U, 2 * U, 8, 24), black)
    ring.position.set(0, -35 * U, k * 47 * U)
    ring.rotation.y = k * 0.75
    me.add(ring)
    line([on(k * 32, -3, 1), on(k * 26, -11, 2), on(k * 16, -12, 2), on(k * 7, -7, 2)], 3.6)
    line([on(k * 28, 5, 0.5), on(k * 19, -0.5, 1), on(k * 10, 4, 1)], 1.5)
    line([on(k * 20, 36, 0.6), on(k * 16, 41, 0.8)], 1.6)
  })
  const eyes = [18, -18].map((u) => {
    const e = ball(5.4, on(u, 9, 0), 0.5, 1.15, 0.95)
    e.userData.moves = true
    return e
  })
  const nose = ink(new T.SphereGeometry(6 * U, 14, 10).scale(0.9, 1, 1.1), '#fff', { w: 0.001, edges: false })
  nose.position.copy(on(0, 25, 1))
  me.add(nose)
  line([on(-7, 27, 3), on(0, 32, 6), on(7, 27, 3)], 1.7)
  line([on(-18, 38, 0.8), on(-10, 44.5, 1), on(0, 46.5, 1), on(10, 44.5, 1), on(18, 38, 0.8)], 1.9)
  // Short hair at the back and sides, under a cap with its brim
  ball(40, V(-9 * U, 8 * U, 0), 1.08, 0.84, 1.24)
  ;[1, -1].forEach((k) => line([on(k * 40, -14, 1.5), on(k * 40.5, -2, 1.5), on(k * 41, 8, 1)], 4))
  const cap = new T.Group(),
    dome = () => new T.SphereGeometry(U, 30, 14, 0, Math.PI * 2, 0, Math.PI / 2).scale(52, 49, 53)
  cap.add(ink(dome(), '#EC662E', { w: 0.014 }))
  ;[0, 1, 2].forEach((n) => {
    const a = (n * Math.PI) / 3 + Math.PI / 6,
      pts = []
    for (let q = 0; q <= 16; q++) {
      const e = (q / 16) * Math.PI
      pts.push(V(Math.cos(e) * Math.cos(a) * 52.6, Math.sin(e) * 49.6, Math.cos(e) * Math.sin(a) * 53.6).multiplyScalar(U))
    }
    line(pts, 1, cap)
  })
  ball(5, V(0, 50 * U, 0), 1, 0.6, 1, black, cap)
  const edge = []
  for (let q = 0; q <= 18; q++) {
    const e = -Math.PI / 2 + (q / 18) * Math.PI
    edge.push(new T.Vector2((24 + Math.cos(e) * 66) * U, Math.sin(e) * 46 * U))
  }
  const brim = ink(new T.ExtrudeGeometry(new T.Shape(edge), { depth: 5 * U, bevelEnabled: false }).rotateX(Math.PI / 2), '#EC662E', { w: 0.012 })
  brim.rotation.z = -0.34
  brim.position.set(4 * U, 14 * U, 0)
  cap.add(brim)
  cap.position.set(-3 * U, 21 * U, 0)
  cap.rotation.z = 0.1
  me.add(cap)
  me.position.set(-0.68, 1.09, 0)
  body.add(me)
  // Neck, polo with its collar, and two arms on the wheel
  const bone = (a, b, r, w = 0.014) => {
    const m = ink(new T.CapsuleGeometry(r, a.distanceTo(b), 5, 16), '#fff', { w, edges: false })
    m.position.copy(a).lerp(b, 0.5)
    m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize())
    body.add(m)
  }
  bone(V(-0.72, 0.68), V(-0.71, 0.86), 0.085)
  const chest = ink(new T.CapsuleGeometry(0.19, 0.3, 8, 24).scale(0.86, 1, 1.42), '#fff', { w: 0.016, edges: false })
  chest.position.set(-0.74, 0.38, 0)
  body.add(chest)
  ;[1, -1].forEach((k) => {
    bone(V(-0.72, 0.56, k * 0.25), V(-0.55, 0.42, k * 0.3), 0.088)
    bone(V(-0.52, 0.42, k * 0.29), V(-0.33, 0.6, k * 0.15), 0.05)
    body.add(rod(V(-0.6, 0.36, k * 0.36), V(-0.49, 0.5, k * 0.25), 0.012))
    const flap = ink(
      new T.ExtrudeGeometry(
        new T.Shape(
          [
            [4, 12],
            [30, 14],
            [36, -4],
            [24, -40],
            [2, -34],
          ].map(([x, y]) => new T.Vector2(k * x * U, y * U)),
        ),
        { depth: 0.016, bevelEnabled: false },
      ),
      '#fff',
      { w: 0.011 },
    )
    flap.position.set(-0.59, 0.72, 0)
    flap.rotation.set(0, Math.PI / 2 + k * 0.6, 0)
    flap.rotateX(-0.38)
    body.add(flap)
    body.add(rod(V(-0.572, 0.55, k * 0.035), V(-0.572, 0.24, k * 0.035), 0.008))
  })
  all.add(body)
  const wheel = (r, d, x, z) => {
    const g = new T.Group(),
      side = Math.sign(z)
    const tyre = ink(new T.CylinderGeometry(r, r, d, 36), '#fff'),
      rim = ink(new T.CylinderGeometry(r * 0.58, r * 0.58, d + 0.05, 28), '#EC662E'),
      hub = new T.Mesh(new T.CylinderGeometry(r * 0.16, r * 0.16, d + 0.12, 16), black)
    ;[tyre, rim, hub].forEach((m) => {
      m.rotation.x = Math.PI / 2
      g.add(m)
    })
    const n = r > 0.5 ? 16 : 12
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2,
        t = new T.Mesh(new T.BoxGeometry(0.1, 0.07, d * 1.02), black)
      t.position.set(Math.cos(a) * (r + 0.03), Math.sin(a) * (r + 0.03), 0)
      t.rotation.z = a + Math.PI / 2
      g.add(t)
    }
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2,
        f = side * (d / 2 + 0.03)
      g.add(rod(V(Math.cos(a) * r * 0.2, Math.sin(a) * r * 0.2, f), V(Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, f), 0.03))
    }
    g.position.set(x, r - 1.1, z)
    all.add(g)
    wheels.push([g, r])
  }
  wheel(0.78, 0.36, -0.72, 0.74)
  wheel(0.78, 0.36, -0.72, -0.74)
  wheel(0.44, 0.26, 1.18, 0.62)
  wheel(0.44, 0.26, 1.18, -0.62)
  const puffs = [0, 1, 2].map(() => {
    const p = ink(new T.SphereGeometry(0.16, 18, 14), '#fff', { w: 0.018, edges: false })
    p.userData.still = false
    all.add(p)
    return p
  })
  root.add(all)
  // Story only: what the app keeps track of, around the tractor
  const cols = [],
    pin = new T.Group(),
    phone = new T.Group()
  if (story) {
    ;[1.7, 2.5, 2.1, 3.1, 3.6].forEach((h, i) => {
      const g = new T.Group()
      g.add(ink(new T.BoxGeometry(0.42, h, 0.42).translate(0, h / 2, 0), i === 4 ? '#EC662E' : i % 2 ? '#000' : '#fff'))
      g.position.set(-1.5 + i * 0.75, -1.1, -1.75)
      all.add(g)
      cols.push(g)
    })
    const drop = new T.LatheGeometry(
      new T.SplineCurve(
        [
          [0, 0],
          [0.2, 0.4],
          [0.48, 0.92],
          [0.55, 1.28],
          [0.42, 1.62],
          [0.18, 1.78],
          [0, 1.81],
        ].map(([x, y]) => new T.Vector2(x, y)),
      ).getPoints(28),
      40,
    )
    pin.add(ink(drop, '#EC662E', { edges: false, w: 0.03 }))
    const eye = ink(new T.CylinderGeometry(0.22, 0.22, 1.14, 28), '#fff')
    eye.rotation.x = Math.PI / 2
    eye.position.y = 1.24
    pin.add(eye)
    all.add(pin)
    box(1.15, 2.1, 0.12, 0, 0, 0, '#fff', phone)
    box(0.92, 1.05, 0.04, 0, 0.35, 0.07, '#EC662E', phone)
    phone.add(rod(V(-0.12, 0.96, 0.08), V(0.12, 0.96, 0.08), 0.02))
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
    const leaf = ink(
      new T.ExtrudeGeometry(
        new T.Shape(
          [
            ...half,
            ...half
              .slice(1, -1)
              .reverse()
              .map(([x, y]) => [-x, y]),
          ].map(([x, y]) => new T.Vector2(x * 0.0042, y * 0.0042)),
        ),
        { depth: 0.04, bevelEnabled: false },
      ),
      '#fff',
      { w: 0.012 },
    )
    leaf.position.set(0, 0.28, 0.12)
    phone.add(leaf)
    phone.add(rod(V(0, 0.15, 0.17), V(0, 0.68, 0.17), 0.012))
    phone.add(rod(V(0, 0.15, 0.13), V(-0.05, -0.05, 0.13), 0.016))
    ;[-0.4, -0.6, -0.8].forEach((y, i) => phone.add(rod(V(-0.4, y, 0.08), V([0.4, 0.15, 0.28][i], y, 0.08), 0.022)))
    all.add(phone)
  }
  const stop = 1.9,
    run = 8.5
  let roll = 0,
    tilt = 0,
    tv = 0,
    face = 0,
    fv = 0,
    lag = 0,
    lv = 0
  const tick = (s) => {
    const t = s.time,
      left = story || s.calm ? 0 : 1 - clamp(t / stop),
      w = (i) => (story ? s.w(i) : 0)
    // It arrives rolling, brakes, and the body rocks on the wheels
    all.position.set(-0.2 - run * left * left, -0.28, 0)
    roll += s.push * s.dt * 6 + w(1) * s.dt * 1.6
    wheels.forEach(([g, r]) => {
      g.rotation.z = -(roll - run * left * left) / r
    })
    const brake = left > 0 ? (-2 * run) / (stop * stop) : 0
    if (s.dt) {
      tv += (-170 * tilt - 7 * tv + 1.7 * brake - s.push * 6) * s.dt
      tilt += tv * s.dt
    }
    body.rotation.z = Math.max(-0.12, Math.min(0.12, tilt))
    body.position.y = s.calm ? 0 : Math.sin(t * 17) * 0.004 + Math.abs(tilt) * 0.15
    // He watches the road, and turns to whoever is moving the tractor
    const seen = s.held || Math.abs(s.push) > 0.05 || w(0) > 0.4 || (!story && !s.calm && t > 3 && (t - 3) % 9 < 2.6),
      a = -Math.PI / 2 - s.yaw
    const want = seen ? Math.max(-1.35, Math.min(1.35, Math.atan2(Math.sin(a), Math.cos(a)))) : 0
    if (s.calm) {
      face = want
      lag = 0
    } else if (s.dt) {
      fv += (90 * (want - face) - 15 * fv) * s.dt
      face += fv * s.dt
      lv += (-140 * lag - 9 * lv - fv * 9) * s.dt
      lag += lv * s.dt
    }
    me.rotation.set(0, face, -tilt * 1.4 + (s.calm ? 0 : Math.sin(t * 1.4) * 0.02))
    const lid = t % 4.3
    eyes.forEach((e) => {
      e.scale.y = !s.calm && lid < 0.13 ? 0.12 : 1
    })
    puffs.forEach((p, i) => {
      const f = s.calm ? 0.2 + i * 0.3 : (t * 0.38 + i / 3) % 1
      p.position.set(0.95 - soft(f) * 0.45 - (left > 0 ? f * 0.6 : 0), 1.2 + f * 0.8, 0.2)
      p.scale.setScalar(0.01 + Math.sin(f * Math.PI) * 1.05)
    })
    cols.forEach((g, i) => {
      const on = spring(w(2) * 1.8 - i * 0.16)
      g.visible = on > 0.01 && w(2) > 0.02
      g.scale.y = Math.max(0.001, on)
    })
    if (story) {
      const d = clamp(w(3) * 1.4)
      pin.visible = d > 0.02
      pin.position.set(2.75, -1.1 + (1 - spring(d)) * 3.4 + (s.calm ? 0 : Math.abs(Math.sin(t * 2.2)) * 0.1), 0.2)
      const f = clamp(w(4) * 1.3)
      phone.visible = f > 0.02
      phone.position.set(1.35, mix(-4, 0.1, spring(f)), 1.7)
      phone.rotation.set(-0.08, mix(-1.4, 0.16, f), s.calm ? 0 : Math.sin(t * 1.2) * 0.03)
    }
  }
  const views = story
    ? [
        { yaw: -0.18, pitch: 0.08, zoom: 2.3, at: [-0.42, 0.72, 0] },
        { yaw: -0.3, pitch: 0.1, zoom: 1.3, at: [0.1, -0.35, 0] },
        { yaw: -0.45, pitch: 0.24, zoom: 0.98, at: [0, 0.4, -0.6] },
        { yaw: 0.3, pitch: 0.16, zoom: 1.02, at: [0.75, -0.05, 0] },
        { yaw: -0.12, pitch: 0.08, zoom: 1.12, at: [0.45, 0.05, 0.6] },
      ]
    : [{ yaw: -0.42, pitch: 0.16, zoom: 1.04, at: [0, 0, 0] }]
  return { views, swing: story ? 0.05 : 0.16, far: 10, fit: 1.25, tick }
}
