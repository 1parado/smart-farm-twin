import * as THREE from 'three'

const rnd = (a, b) => a + Math.random() * (b - a)

// 植被禁区（建筑/道路/场院，含余量）
const BLOCKS = [
  [-41, -9, -9, 9],      // 温室 A
  [-39, -11, -33, -19],  // 温室 B
  [34, 62, -25, -11],    // 植物工厂
  [-85, 95, 25, 39],     // 主路 + 大门
  [-7, 3, -53, 41],      // 支路
  [-8, 64, 4, 12]        // 厂区路
]
function blocked(x, z, pad = 0.8) {
  if ((x - 66) ** 2 + (z - 46) ** 2 < (13.5 + pad) ** 2) return true // 水塘
  return BLOCKS.some(([x0, x1, z0, z1]) => x > x0 - pad && x < x1 + pad && z > z0 - pad && z < z1 + pad)
}

// 园区大地块：草地、道路、水塘、树木、大门、路灯
export function buildTerrain(scene) {
  const lamps = []
  const dummy = new THREE.Object3D()
  const cc = new THREE.Color()

  // 草地（顶点色噪声，避免纯色大平面）
  const gGeo = new THREE.PlaneGeometry(320, 320, 64, 64)
  const gp = gGeo.attributes.position
  const gCol = new Float32Array(gp.count * 3)
  const c1 = new THREE.Color(0x42703a), c2 = new THREE.Color(0x5d9152), cT = new THREE.Color()
  for (let i = 0; i < gp.count; i++) {
    const x = gp.getX(i), y = gp.getY(i)
    const n = (Math.sin(x * 0.07) * Math.cos(y * 0.055) + Math.sin(x * 0.021 + y * 0.033)) * 0.25 + 0.5
    cT.copy(c1).lerp(c2, Math.max(0, Math.min(1, n + rnd(-0.12, 0.12))))
    gCol[i * 3] = cT.r; gCol[i * 3 + 1] = cT.g; gCol[i * 3 + 2] = cT.b
  }
  gGeo.setAttribute('color', new THREE.BufferAttribute(gCol, 3))
  const ground = new THREE.Mesh(gGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }))
  ground.rotation.x = -Math.PI / 2
  ground.receiveShadow = true
  scene.add(ground)

  // 远处山丘剪影
  const hillMat = new THREE.MeshStandardMaterial({ color: 0x3f6a4a, roughness: 1 })
  for (let i = 0; i < 7; i++) {
    const r = 30 + Math.random() * 40
    const hill = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), hillMat)
    const a = (i / 7) * Math.PI * 2 + 0.4
    hill.position.set(Math.cos(a) * 170, -2, Math.sin(a) * 170)
    hill.scale.y = 0.35
    scene.add(hill)
  }

  // 道路（主路横向 + 支路纵向 + 厂区路）
  const roadMat = new THREE.MeshStandardMaterial({ color: 0x494f58, roughness: 0.9 })
  const main = new THREE.Mesh(new THREE.PlaneGeometry(170, 9), roadMat)
  main.rotation.x = -Math.PI / 2; main.position.set(5, 0.03, 32); main.receiveShadow = true
  scene.add(main)
  const branch = new THREE.Mesh(new THREE.PlaneGeometry(7, 90), roadMat)
  branch.rotation.x = -Math.PI / 2; branch.position.set(-2, 0.03, -6); branch.receiveShadow = true
  scene.add(branch)
  const toFactory = new THREE.Mesh(new THREE.PlaneGeometry(70, 6), roadMat)
  toFactory.rotation.x = -Math.PI / 2; toFactory.position.set(28, 0.03, 8); toFactory.receiveShadow = true
  scene.add(toFactory)

  // 路肩碎石带
  const shoulderMat = new THREE.MeshStandardMaterial({ color: 0x5a6168, roughness: 1 })
  for (const sz of [26.9, 37.1]) {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(172, 0.9), shoulderMat)
    s.rotation.x = -Math.PI / 2; s.position.set(5, 0.026, sz)
    scene.add(s)
  }
  for (const sx of [-5.9, 1.9]) {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 92), shoulderMat)
    s.rotation.x = -Math.PI / 2; s.position.set(sx, 0.026, -6)
    scene.add(s)
  }

  // 路面虚线
  const dashMat = new THREE.MeshBasicMaterial({ color: 0xd8dde3 })
  for (let x = -78; x < 86; x += 8) {
    const d = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.25), dashMat)
    d.rotation.x = -Math.PI / 2; d.position.set(x, 0.05, 32)
    scene.add(d)
  }

  // 水塘
  const pond = new THREE.Mesh(
    new THREE.CircleGeometry(13, 40),
    new THREE.MeshStandardMaterial({ color: 0x2e6f8e, roughness: 0.12, metalness: 0.55 })
  )
  pond.rotation.x = -Math.PI / 2; pond.position.set(66, 0.06, 46)
  scene.add(pond)
  const shore = new THREE.Mesh(new THREE.RingGeometry(12.6, 14.2, 40), new THREE.MeshStandardMaterial({ color: 0x8a8f96, roughness: 1 }))
  shore.rotation.x = -Math.PI / 2; shore.position.set(66, 0.04, 46)
  scene.add(shore)

  // 雨后水洼（仅降雨时可见）
  const pudMat = new THREE.MeshStandardMaterial({ color: 0x1d2a34, roughness: 0.06, metalness: 0.5, transparent: true, opacity: 0.85 })
  const puddles = new THREE.Group()
  for (const [x, z, r] of [[-30, 24.4, 2.1], [-58, 41, 1.6], [16, 39.4, 2.4], [46, 24.2, 1.8], [62, -8, 2.2], [8, -22, 1.7], [-44, 13, 2.0], [-4, -42, 1.6]]) {
    const p = new THREE.Mesh(new THREE.CircleGeometry(r, 18), pudMat)
    p.rotation.x = -Math.PI / 2; p.position.set(x, 0.02, z)
    puddles.add(p)
  }
  puddles.visible = false
  scene.add(puddles)

  // 树木（实例化：树干 ×1 draw + 树冠 ×1 draw）
  const treeSpots = [
    [-46, 14], [-46, 22], [-30, 16], [-14, 20], [6, 12], [30, 36], [38, 34], [52, 30], [60, 20], [72, 12],
    [-60, -10], [-55, 5], [10, -18], [18, -30], [36, -38], [70, -30], [-40, -40], [0, -30], [24, 20], [8, 26],
    [-20, 26], [44, 20], [80, 34], [-70, 25],
    [-52, -30], [-58, -42], [-28, -50], [-80, 14], [0, 44], [20, 45], [42, 47], [52, 58], [68, -48], [78, -8], [-72, 4], [86, 22]
  ]
  const TN = treeSpots.length
  const trunkGeo = new THREE.CylinderGeometry(0.22, 0.32, 2.2, 6)
  trunkGeo.translate(0, 1.1, 0)
  const trunks = new THREE.InstancedMesh(trunkGeo, new THREE.MeshStandardMaterial({ color: 0x6b4a2e, roughness: 1 }), TN)
  trunks.castShadow = true
  const leafGeo = new THREE.IcosahedronGeometry(1, 0)
  const leaves = new THREE.InstancedMesh(leafGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true }), TN * 3)
  leaves.castShadow = true
  const leafHue = [0.31, 0.34, 0.29]
  for (let i = 0; i < TN; i++) {
    const [x, z] = treeSpots[i]
    const s = rnd(0.8, 1.5)
    dummy.position.set(x, 0, z); dummy.rotation.set(0, rnd(0, Math.PI), 0); dummy.scale.setScalar(s)
    dummy.updateMatrix(); trunks.setMatrixAt(i, dummy.matrix)
    for (let l = 0; l < 3; l++) {
      dummy.position.set(x + rnd(-0.6, 0.6) * s, (2.4 + l * 0.9) * s, z + rnd(-0.6, 0.6) * s)
      dummy.rotation.set(rnd(-0.2, 0.2), rnd(0, Math.PI), rnd(-0.2, 0.2))
      dummy.scale.setScalar((1.5 - l * 0.35) * s)
      dummy.updateMatrix(); leaves.setMatrixAt(i * 3 + l, dummy.matrix)
      cc.setHSL(leafHue[l] + rnd(-0.02, 0.02), rnd(0.35, 0.5), rnd(0.24, 0.36))
      leaves.setColorAt(i * 3 + l, cc)
    }
  }
  trunks.instanceMatrix.needsUpdate = true
  leaves.instanceMatrix.needsUpdate = true
  scene.add(trunks, leaves)

  // 灌木 ×80
  const bushes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.5, 0), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true }), 80)
  bushes.castShadow = true
  let bi = 0, guard = 0
  while (bi < 80 && guard++ < 4000) {
    const x = rnd(-96, 104), z = rnd(-58, 56)
    if (blocked(x, z, 0.4)) continue
    dummy.position.set(x, rnd(0.2, 0.35), z)
    dummy.rotation.set(0, rnd(0, Math.PI), 0)
    dummy.scale.set(rnd(0.7, 1.7), rnd(0.5, 1.1), rnd(0.7, 1.7))
    dummy.updateMatrix(); bushes.setMatrixAt(bi, dummy.matrix)
    cc.setHSL(rnd(0.28, 0.36), rnd(0.35, 0.52), rnd(0.16, 0.26))
    bushes.setColorAt(bi, cc)
    bi++
  }
  bushes.count = bi
  scene.add(bushes)

  // 草叶 ×3000（单 draw call）
  const bladeGeo = new THREE.PlaneGeometry(0.15, 0.62)
  bladeGeo.translate(0, 0.31, 0)
  const grass = new THREE.InstancedMesh(bladeGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, side: THREE.DoubleSide }), 3000)
  let gi = 0; guard = 0
  while (gi < 3000 && guard++ < 60000) {
    const x = rnd(-100, 108), z = rnd(-64, 60)
    if (blocked(x, z)) continue
    dummy.position.set(x, 0, z)
    dummy.rotation.set(rnd(-0.1, 0.1), rnd(0, Math.PI), 0)
    dummy.scale.setScalar(rnd(0.6, 1.35))
    dummy.updateMatrix(); grass.setMatrixAt(gi, dummy.matrix)
    cc.setHSL(rnd(0.25, 0.33), rnd(0.42, 0.6), rnd(0.22, 0.38))
    grass.setColorAt(gi, cc)
    gi++
  }
  grass.count = gi
  scene.add(grass)

  // 野花 ×220
  const petals = [0xf2d33c, 0xe8746b, 0xc98bd9, 0xf0f4f8, 0xf2a65a]
  const flowers = new THREE.InstancedMesh(new THREE.SphereGeometry(0.075, 6, 5), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 }), 220)
  let fi = 0; guard = 0
  while (fi < 220 && guard++ < 20000) {
    const x = rnd(-96, 104), z = rnd(-58, 56)
    if (blocked(x, z)) continue
    dummy.position.set(x, rnd(0.12, 0.4), z)
    dummy.rotation.set(0, 0, 0)
    dummy.scale.setScalar(rnd(0.8, 1.6))
    dummy.updateMatrix(); flowers.setMatrixAt(fi, dummy.matrix)
    flowers.setColorAt(fi, cc.setHex(petals[fi % petals.length]))
    fi++
  }
  flowers.count = fi
  scene.add(flowers)

  // 大门（园区入口）
  const gate = new THREE.Group()
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xe8ecef, roughness: 0.8 })
  const railMat = new THREE.MeshStandardMaterial({ color: 0x2a2f36, roughness: 0.6, metalness: 0.4 })
  for (const sx of [-7, 7]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 5.4, 1.4), wallMat)
    pillar.position.set(sx, 2.7, 0); pillar.castShadow = true
    gate.add(pillar)
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.4, 1.8), wallMat)
    cap.position.set(sx, 5.6, 0)
    gate.add(cap)
    for (let i = 0; i < 2; i++) {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.3, 6.4), railMat)
      wing.position.set(sx * 0.35, 1 + i * 2.4, 0)
      gate.add(wing)
    }
  }
  for (const side of [-1, 1]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(16, 3.2, 0.7), wallMat)
    wall.position.set(side * 15.5, 1.6, 0); wall.castShadow = true
    gate.add(wall)
  }
  gate.position.set(-2, 0, 36.6)
  scene.add(gate)

  // 路灯
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x30363d, roughness: 0.6 })
  const lampMatOff = new THREE.MeshStandardMaterial({ color: 0x556, emissive: 0xffe9b0, emissiveIntensity: 0 })
  for (const [x, z] of [[-40, 28], [-16, 28], [12, 28], [40, 28], [64, 28], [-2, 12], [-2, -8], [-2, -26]]) {
    const g = new THREE.Group()
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 4.6, 6), poleMat)
    pole.position.y = 2.3
    g.add(pole)
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), lampMatOff.clone())
    head.position.y = 4.7
    g.add(head)
    g.position.set(x, 0, z)
    scene.add(g)
    lamps.push(head)
  }

  return { lamps, ground, roadMat, puddles, lampNight: true }
}

// 田间设备：气象站 / 监控杆 / 水肥一体机（返回可动画部件）
export function buildProps(scene) {
  const white = new THREE.MeshStandardMaterial({ color: 0xdfe5e8, roughness: 0.5 })
  const dark = new THREE.MeshStandardMaterial({ color: 0x2b3138, roughness: 0.55 })
  const panelMat = new THREE.MeshStandardMaterial({ color: 0x1d3a5f, roughness: 0.3, metalness: 0.6 })

  const anim = { anemometer: null, camDome: null }

  // —— 气象站 ——
  const ws = new THREE.Group()
  const wsPole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 3.2, 8), white)
  wsPole.position.y = 1.6; wsPole.castShadow = true
  ws.add(wsPole)
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.8, 0.4), white)
  box.position.y = 1.5; box.castShadow = true
  ws.add(box)
  const panel = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.05, 0.6), panelMat)
  panel.position.set(0.5, 2.4, 0); panel.rotation.z = -0.5
  ws.add(panel)
  // 百叶箱
  const shield = new THREE.Group()
  for (let i = 0; i < 4; i++) {
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.28 - i * 0.03, 0.3 - i * 0.03, 0.08, 12), white)
    disc.position.y = 2.85 + i * 0.12
    shield.add(disc)
  }
  shield.position.x = -0.35
  ws.add(shield)
  // 风速计（旋转）
  const anem = new THREE.Group()
  for (let i = 0; i < 3; i++) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.03, 0.06), white)
    arm.rotation.y = (i / 3) * Math.PI * 2
    const cup = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), dark)
    cup.position.set(Math.cos((i / 3) * Math.PI * 2) * 0.25, 0, Math.sin((i / 3) * Math.PI * 2) * 0.25)
    arm.add(cup)
    anem.add(arm)
  }
  anem.position.set(0, 3.5, 0)
  ws.add(anem)
  anim.anemometer = anem
  ws.position.set(4, 0, 20)
  scene.add(ws)

  // —— 监控杆 ×3 ——
  const makeCamPole = (x, z) => {
    const g = new THREE.Group()
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 4.4, 8), white)
    pole.position.y = 2.2; pole.castShadow = true
    g.add(pole)
    const cam = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.28, 0.24), white)
    cam.position.set(0.25, 4.3, 0); cam.rotation.z = -0.35
    g.add(cam)
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 12), dark)
    lens.position.set(0.52, 4.22, 0); lens.rotation.z = Math.PI / 2 - 0.35
    g.add(lens)
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), white)
    dome.rotation.x = Math.PI
    dome.position.set(-0.15, 3.95, 0)
    g.add(dome)
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.05, 0.6), panelMat)
    p.position.set(0, 3.4, -0.4); p.rotation.x = -0.6
    g.add(p)
    g.position.set(x, 0, z)
    scene.add(g)
    return dome
  }
  anim.camDome = makeCamPole(0, 30)
  makeCamPole(31, 27)
  makeCamPole(-9, 15)

  // —— 水肥一体机 ——
  const fert = new THREE.Group()
  const pad = new THREE.Mesh(new THREE.BoxGeometry(6, 0.25, 4), white)
  pad.position.y = 0.12; pad.receiveShadow = true
  fert.add(pad)
  const tankColors = [0x2f6fb0, 0xe8ecef, 0x2f6fb0]
  tankColors.forEach((c, i) => {
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 2.2, 16), new THREE.MeshStandardMaterial({ color: c, roughness: 0.4 }))
    tank.position.set(-1.8 + i * 1.8, 1.35, -0.6); tank.castShadow = true
    fert.add(tank)
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.15, 16), dark)
    lid.position.set(-1.8 + i * 1.8, 2.5, -0.6)
    fert.add(lid)
  })
  const pump = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 1), new THREE.MeshStandardMaterial({ color: 0x3a7d44, roughness: 0.5 }))
  pump.position.set(0, 0.85, 1.1); pump.castShadow = true
  fert.add(pump)
  const pipeMat = new THREE.MeshStandardMaterial({ color: 0x9aa4ad, roughness: 0.4, metalness: 0.5 })
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 9, 8), pipeMat)
  pipe.rotation.z = Math.PI / 2; pipe.position.set(-4.5, 0.35, 1.1)
  fert.add(pipe)
  fert.position.set(-10, 0, 10)
  scene.add(fert)

  return anim
}
