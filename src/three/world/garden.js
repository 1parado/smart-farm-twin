import * as THREE from 'three'
import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js'

// 共享菜园：16 块认领地块 + 杂草 + 喷灌
export function buildGarden(scene, plots) {
  const g = new THREE.Group()
  scene.add(g)

  const bedMat = new THREE.MeshStandardMaterial({ color: 0xc9cdd2, roughness: 0.8 })
  const dry = new THREE.Color(0x8a6a4a), wet = new THREE.Color(0x4a3526)

  const items = []
  for (const p of plots) {
    const cell = new THREE.Group()
    cell.position.set(p.x, 0, p.z)
    g.add(cell)
    const bed = new THREE.Mesh(new THREE.BoxGeometry(4, 0.4, 3.2), bedMat)
    bed.position.y = 0.2; bed.receiveShadow = true
    cell.add(bed)
    const soilMat = new THREE.MeshStandardMaterial({ color: dry.clone(), roughness: 1 })
    const soil = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 2.9), soilMat)
    soil.rotation.x = -Math.PI / 2
    soil.position.y = 0.41
    cell.add(soil)

    // 叶菜簇
    const leaves = []
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x4a9f3f, roughness: 0.85 })
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.3, 7, 5), leafMat)
      m.scale.set(1, 0.55, 1)
      m.position.set(-1.4 + (i % 3) * 1.4, 0.55, -0.7 + Math.floor(i / 3) * 1.4)
      cell.add(m)
      leaves.push(m)
    }

    // 杂草池（最多 5 株）
    const weeds = []
    const weedMat = new THREE.MeshStandardMaterial({ color: 0x2c5e1f, roughness: 1 })
    for (let i = 0; i < 5; i++) {
      const w = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.5, 5), weedMat)
      w.position.set((Math.random() - 0.5) * 3.2, 0.65, (Math.random() - 0.5) * 2.4)
      w.visible = false
      cell.add(w)
      weeds.push(w)
    }

    // 地块编号牌
    if (p.claimed) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.7, 0.08), new THREE.MeshStandardMaterial({ color: 0xe8ecef }))
      post.position.set(1.8, 0.75, 1.4)
      cell.add(post)
      const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.3), new THREE.MeshStandardMaterial({ color: p.id <= 12 ? 0x35e0a1 : 0xf5c86b, emissive: 0x0a2a1a, roughness: 0.4 }))
      tag.position.set(1.8, 1.05, 1.41)
      cell.add(tag)
    }

    items.push({ plot: p, soilMat, leaves, weeds, dry: dry.clone(), wet: wet.clone() })
  }

  // 喷灌器 ×4 + 水花粒子
  const sprinklers = []
  const headMat = new THREE.MeshStandardMaterial({ color: 0x2f6fb0, roughness: 0.4, metalness: 0.3 })
  for (const [sx, sz] of [[12, 10], [32, 10], [12, 28], [32, 28]]) {
    const s = new THREE.Group()
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.7, 8), headMat)
    stem.position.y = 0.35
    s.add(stem)
    const arm = new THREE.Group()
    for (const dir of [-1, 1]) {
      const a = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.05, 0.05), headMat)
      a.position.x = dir * 0.35
      arm.add(a)
    }
    arm.position.y = 0.75
    s.add(arm)
    // 水滴粒子
    const dropGeo = new THREE.BufferGeometry()
    const dp = []
    for (let i = 0; i < 60; i++) dp.push(0, 0, 0)
    dropGeo.setAttribute('position', new THREE.Float32BufferAttribute(dp, 3))
    const drops = new THREE.Points(dropGeo, new THREE.PointsMaterial({ color: 0x8fd4f2, size: 0.14, transparent: true, opacity: 0 }))
    s.add(drops)
    s.position.set(sx, 0, sz)
    g.add(s)
    sprinklers.push({ arm, drops, seed: Math.random() * 100 })
  }

  // 灭虫灯 ×2：立杆 + 紫色灯头
  const bugLamps = []
  const lampMat = new THREE.MeshStandardMaterial({ color: 0xb04be3, emissive: 0x9a3fd0, emissiveIntensity: 0 })
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x5a6570, roughness: 0.6, metalness: 0.3 })
  for (const [lx, lz] of [[11, 19], [33, 19]]) {
    const lamp = new THREE.Group()
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 2.2, 6), poleMat)
    pole.position.y = 1.1
    lamp.add(pole)
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.14, 0.4, 8), lampMat.clone())
    head.position.y = 2.35
    lamp.add(head)
    const glow = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 6), new THREE.MeshBasicMaterial({ color: 0xc77dff, transparent: true, opacity: 0 }))
    glow.position.y = 2.3
    lamp.add(glow)
    lamp.position.set(lx, 0, lz)
    g.add(lamp)
    bugLamps.push({ head: head.material, glow })
  }

  const el = document.createElement('div')
  el.className = 'scene-label'
  const dot = document.createElement('span')
  dot.className = 'dot'
  el.appendChild(dot)
  el.appendChild(document.createTextNode('共享菜园'))
  const obj = new CSS2DObject(el)
  obj.position.set(22, 3.2, 19)
  scene.add(obj)

  return {
    update(soil, irrigating, bugsOn, dt) {
      for (const it of items) {
        const gg = it.plot.crop.g
        const sc = 0.25 + gg * 1.15
        for (const l of it.leaves) {
          l.scale.set(sc, sc * 0.55, sc)
          l.position.y = 0.42 + sc * 0.28
        }
        it.soilMat.color.copy(it.dry).lerp(it.wet, THREE.MathUtils.clamp((soil - 30) / 45, 0, 1))
        it.weeds.forEach((w, i) => {
          w.visible = i < it.plot.weeds
          if (w.visible) w.scale.setScalar(0.7 + Math.min(it.plot.weeds, 5) * 0.12)
        })
      }
      for (const s of sprinklers) {
        s.arm.rotation.y += dt * (irrigating ? 5 : 0)
        s.drops.material.opacity = irrigating ? 0.8 : 0
        if (irrigating) {
          const pos = s.drops.geometry.attributes.position
          const t = performance.now() / 1000 + s.seed
          for (let i = 0; i < pos.count; i++) {
            const ph = (t * 1.4 + i / pos.count) % 1
            const a = (i / pos.count) * Math.PI * 2 + Math.floor(t) * 0.7
            const r = ph * 3.2
            pos.setX(i, Math.cos(a) * r)
            pos.setZ(i, Math.sin(a) * r)
            pos.setY(i, 0.8 + ph * 1.6 - ph * ph * 2.4)
          }
          pos.needsUpdate = true
        }
      }
      const bugPulse = bugsOn ? 1.8 + Math.sin(performance.now() / 500) * 0.5 : 0
      for (const b of bugLamps) {
        b.head.emissiveIntensity = bugPulse
        b.glow.material.opacity = bugsOn ? 0.25 + Math.sin(performance.now() / 500) * 0.1 : 0
      }
    }
  }
}
