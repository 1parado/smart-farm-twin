import * as THREE from 'three'
import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js'

const MAT = {
  glass: new THREE.MeshPhysicalMaterial({ color: 0xcfe8ef, transparent: true, opacity: 0.2, roughness: 0.08, metalness: 0, side: THREE.DoubleSide, depthWrite: false }),
  frame: new THREE.MeshStandardMaterial({ color: 0xd4dade, roughness: 0.35, metalness: 0.75 }),
  shade: new THREE.MeshStandardMaterial({ color: 0x39424a, roughness: 0.95 }),
  concrete: new THREE.MeshStandardMaterial({ color: 0xb9bec4, roughness: 0.9 }),
  channel: new THREE.MeshStandardMaterial({ color: 0xeef2f4, roughness: 0.5 }),
  substrate: new THREE.MeshStandardMaterial({ color: 0x4a3526, roughness: 1 }),
  stem: new THREE.MeshStandardMaterial({ color: 0x3f8f3a, roughness: 0.8 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x2f7d33, roughness: 0.85 }),
  flower: new THREE.MeshStandardMaterial({ color: 0xf2d33c, roughness: 0.6, emissive: 0x554400, emissiveIntensity: 0.2 })
}

/**
 * 文洛式玻璃温室：遮阳帘 / 补光灯带 / 环流风机 / NFT 栽培架番茄
 * detail=true 时生成完整内部（温室 A）
 */
export function buildGreenhouse(scene, { cx, cz, length, width, wallH = 3.6, ridgeH = 6.2, detail = false, label = null, rows = [] }) {
  const g = new THREE.Group()
  g.position.set(cx, 0, cz)
  scene.add(g)

  const halfL = length / 2, halfW = width / 2
  const rise = ridgeH - wallH, run = halfW
  const slopeLen = Math.hypot(rise, run)
  const ang = Math.atan2(rise, run)

  // 基础 + 端墙 + 侧墙 + 屋顶
  const base = new THREE.Mesh(new THREE.BoxGeometry(length + 0.6, 0.35, width + 0.6), MAT.concrete)
  base.position.y = 0.17; base.receiveShadow = true
  g.add(base)

  for (const sx of [-halfL, halfL]) {
    const shape = new THREE.Shape()
    shape.moveTo(-halfW, 0); shape.lineTo(halfW, 0); shape.lineTo(halfW, wallH); shape.lineTo(0, ridgeH); shape.lineTo(-halfW, wallH); shape.closePath()
    const wall = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.12, bevelEnabled: false }), MAT.glass)
    wall.rotation.y = Math.PI / 2
    wall.position.set(sx, 0.35, 0)
    g.add(wall)
    // 端墙立柱边框
    for (const sz of [-halfW, 0, halfW]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.18, wallH, 0.18), MAT.frame)
      p.position.set(sx, wallH / 2 + 0.35, sz); p.castShadow = true
      g.add(p)
    }
  }

  for (const sz of [-halfW, halfW]) {
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(length, wallH), MAT.glass)
    wall.position.set(0, wallH / 2 + 0.35, sz)
    if (sz < 0) wall.rotation.y = Math.PI
    g.add(wall)
  }

  const roofMats = []
  for (const sz of [-1, 1]) {
    const roof = new THREE.Mesh(new THREE.PlaneGeometry(length, slopeLen), MAT.glass)
    roof.position.set(0, (wallH + ridgeH) / 2 + 0.38, sz * run / 2)
    roof.rotation.x = -Math.PI / 2 - sz * ang
    g.add(roof)
    roofMats.push(roof)
  }

  // 骨架：立柱 / 人字梁 / 檩条 / 屋脊
  for (let x = -halfL; x <= halfL + 0.01; x += length / 8) {
    for (const sz of [-halfW, halfW]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.14, wallH, 0.14), MAT.frame)
      p.position.set(x, wallH / 2 + 0.35, sz); p.castShadow = true
      g.add(p)
    }
    for (const sz of [-1, 1]) {
      const rafter = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, slopeLen), MAT.frame)
      rafter.position.set(x, (wallH + ridgeH) / 2 + 0.42, sz * run / 2)
      rafter.rotation.x = sz * ang
      g.add(rafter)
    }
  }
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(length, 0.16, 0.16), MAT.frame)
  ridge.position.set(0, ridgeH + 0.4, 0)
  g.add(ridge)
  for (const sz of [-1, 1]) {
    const purlin = new THREE.Mesh(new THREE.BoxGeometry(length, 0.1, 0.1), MAT.frame)
    purlin.position.set(0, wallH + rise * 0.55 + 0.38, sz * run * 0.28)
    purlin.rotation.x = 0
    g.add(purlin)
  }

  // —— 外遮阳帘：从檐口向屋脊展开 ——
  const shades = []
  for (const sz of [-1, 1]) {
    const geo = new THREE.PlaneGeometry(length - 0.4, slopeLen)
    geo.translate(0, slopeLen / 2, 0)
    const holder = new THREE.Group()
    holder.position.set(0, wallH + 0.45, sz * halfW)
    holder.rotation.x = -Math.PI / 2 - sz * ang
    const mesh = new THREE.Mesh(geo, MAT.shade)
    mesh.scale.y = 0.001
    holder.add(mesh)
    g.add(holder)
    shades.push(mesh)
  }

  // —— 门（+z 侧）——
  const door = new THREE.Group()
  for (const dx of [-1.1, 1.1]) {
    const f = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.6, 0.16), MAT.frame)
    f.position.set(dx, 1.3, 0)
    door.add(f)
  }
  const top = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.16, 0.16), MAT.frame)
  top.position.y = 2.6
  door.add(top)
  const leaf = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.4), new THREE.MeshPhysicalMaterial({ color: 0x9fc4d4, transparent: true, opacity: 0.5, roughness: 0.1, side: THREE.DoubleSide }))
  leaf.position.set(0, 1.25, 0)
  door.add(leaf)
  door.position.set(0, 0.35, halfW + 0.05)
  g.add(door)

  const out = { group: g, shades, lightsOn: 0, fans: [], lightBars: [], pointLights: [], plants: [], rows: [], dripLines: [], substrateMats: [] }

  if (detail) {
    // 栽培行（NFT 渠道 + 番茄）
    for (const row of rows) {
      const rx = row.x - cx
      const channel = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.28, 13), MAT.channel)
      channel.position.set(rx, 0.78, 0); channel.castShadow = true
      g.add(channel)
      for (const lz of [-6, 6]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.6, 0.1), MAT.frame)
        leg.position.set(rx, 0.5, lz)
        g.add(leg)
      }
      const subMat = MAT.substrate.clone()
      const sub = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.1, 12.8), subMat)
      sub.position.set(rx, 0.95, 0)
      g.add(sub)
      out.substrateMats.push(subMat)
      const drip = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 12.8, 6), new THREE.MeshStandardMaterial({ color: 0x2f8fb0, roughness: 0.4 }))
      drip.rotation.x = Math.PI / 2
      drip.position.set(rx + 0.5, 1.05, 0)
      g.add(drip)
      out.dripLines.push(drip)

      // 补光灯带
      const barMat = new THREE.MeshStandardMaterial({ color: 0xdddddd, emissive: 0xfff0d0, emissiveIntensity: 0 })
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 12.6), barMat)
      bar.position.set(rx, 3.15, 0)
      g.add(bar)
      out.lightBars.push(barMat)

      // 番茄植株
      const plants = []
      for (let i = 0; i < 10; i++) {
        const pz = -6 + i * 1.34
        const plant = new THREE.Group()
        plant.position.set(rx, 1.0, pz)
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 1, 6), MAT.stem)
        plant.add(stem)
        const leaves = []
        for (let l = 0; l < 3; l++) {
          const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 6), MAT.leaf)
          leaf.scale.set(1, 0.35, 1)
          leaf.position.set((l % 2 ? 0.22 : -0.22), 0, (l - 1) * 0.3)
          plant.add(leaf)
          leaves.push(leaf)
        }
        const flowers = []
        for (let f = 0; f < 2; f++) {
          const fl = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), MAT.flower)
          fl.position.set(0.15 - f * 0.3, 0, 0.2 - f * 0.4)
          fl.visible = false
          plant.add(fl)
          flowers.push(fl)
        }
        const fruits = []
        for (let f = 0; f < 4; f++) {
          const fm = new THREE.MeshStandardMaterial({ color: 0x3f8f3a, roughness: 0.4 })
          const fr = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), fm)
          const a = (f / 4) * Math.PI * 2
          fr.position.set(Math.cos(a) * 0.22, 0, Math.sin(a) * 0.22)
          fr.visible = false
          plant.add(fr)
          fruits.push({ mesh: fr, mat: fm, seed: Math.random() })
        }
        g.add(plant)
        plants.push({ plant, stem, leaves, fruits, flowers, row })
      }
      out.plants.push({ row, plants })
    }

    // 环流风机 ×3
    for (const fx of [-length / 3, 0, length / 3]) {
      const fan = new THREE.Group()
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.12, 8, 20), MAT.frame)
      fan.add(ring)
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.2, 10), new THREE.MeshStandardMaterial({ color: 0x30363d }))
      hub.rotation.x = Math.PI / 2
      fan.add(hub)
      const blades = new THREE.Group()
      for (let b = 0; b < 5; b++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.03), new THREE.MeshStandardMaterial({ color: 0x555f68 }))
        blade.position.set(Math.cos((b / 5) * Math.PI * 2) * 0.26, Math.sin((b / 5) * Math.PI * 2) * 0.26, 0)
        blade.rotation.z = (b / 5) * Math.PI * 2
        blade.rotation.x = 0.5
        blades.add(blade)
      }
      fan.add(blades)
      fan.position.set(fx, ridgeH - 1.1, 0)
      g.add(fan)
      out.fans.push(blades)
    }

    // 补光点光源（限制数量）+ 夜间安保微光
    for (const lx of [-length / 4, length / 4]) {
      const pl = new THREE.PointLight(0xffe9c0, 0, 20, 1.8)
      pl.position.set(lx, 3, 0)
      g.add(pl)
      out.pointLights.push(pl)
      const sec = new THREE.PointLight(0x8fb4d9, 0, 18, 2)
      sec.position.set(lx, 2.6, 0)
      g.add(sec)
      out.secLights = out.secLights || []
      out.secLights.push(sec)
    }

    // 控制箱
    const ctrl = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.0, 0.25), new THREE.MeshStandardMaterial({ color: 0xdfe5e8, roughness: 0.5 }))
    ctrl.position.set(halfL - 3, 1.6, halfW - 0.2)
    g.add(ctrl)
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshStandardMaterial({ color: 0x35e0a1, emissive: 0x35e0a1, emissiveIntensity: 1 }))
    led.position.set(halfL - 3, 2.2, halfW - 0.08)
    g.add(led)
    out.led = led

    // 土壤传感器 S-01：立杆 + 黄色显示头 + 屏幕 + 水平插入栽培槽基质的探头
    const sensorG = new THREE.Group()
    sensorG.position.set(-10.4, 0, -4.2)
    g.add(sensorG)
    const sPole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 1.05, 8), new THREE.MeshStandardMaterial({ color: 0xd4dade, roughness: 0.4, metalness: 0.6 }))
    sPole.position.y = 0.52
    sensorG.add(sPole)
    const sHead = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.46, 0.14), new THREE.MeshStandardMaterial({ color: 0xf2d33c, roughness: 0.55 }))
    sHead.position.y = 1.28; sHead.castShadow = true
    sensorG.add(sHead)
    const sScreenMat = new THREE.MeshStandardMaterial({ color: 0x082018, emissive: 0x4be3b4, emissiveIntensity: 1.1 })
    const sScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.22), sScreenMat)
    sScreen.position.set(0, 1.32, 0.072)
    sensorG.add(sScreen)
    const sTx = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), new THREE.MeshStandardMaterial({ color: 0x113322, emissive: 0x35e0a1, emissiveIntensity: 2 }))
    sTx.position.set(0, 1.56, 0.05)
    sensorG.add(sTx)
    const sProbe = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.032, 1.6, 6), new THREE.MeshStandardMaterial({ color: 0x5a6570, roughness: 0.4, metalness: 0.5 }))
    sProbe.rotation.z = Math.PI / 2
    sProbe.position.set(-0.95, 0.95, 0)
    sensorG.add(sProbe)

    const tagEl = document.createElement('div')
    tagEl.className = 'sensor-tag'
    tagEl.style.display = 'none'
    const tagObj = new CSS2DObject(tagEl)
    tagObj.position.set(-10.4, 2.15, -4.2)
    g.add(tagObj)
    out.sensorTag = tagEl
    out.sensorScreen = sScreenMat
    out.sensorTx = sTx.material

    // 室内地坪（水泥）+ 端头储液桶 + 工具架
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(length - 1, width - 1), new THREE.MeshStandardMaterial({ color: 0x979d97, roughness: 0.95 }))
    floor.rotation.x = -Math.PI / 2; floor.position.y = 0.356; floor.receiveShadow = true
    g.add(floor)
    const barrelMat = new THREE.MeshStandardMaterial({ color: 0x2f6fb0, roughness: 0.45 })
    for (const [bx, bz] of [[halfL - 1.5, -halfW + 1.7], [halfL - 1.5, -halfW + 3.2], [halfL - 2.7, -halfW + 2.4]]) {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 1.05, 12), barrelMat)
      b.position.set(bx, 0.88, bz); b.castShadow = true
      g.add(b)
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.03, 6, 14), new THREE.MeshStandardMaterial({ color: 0x30363d, roughness: 0.6 }))
      ring.rotation.x = Math.PI / 2; ring.position.set(bx, 1.2, bz)
      g.add(ring)
    }
    const rackMat = new THREE.MeshStandardMaterial({ color: 0x3a7d44, roughness: 0.7 })
    const rack = new THREE.Group()
    for (const dx of [-0.8, 0.8]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.7, 0.1), rackMat)
      post.position.set(dx, 0.85, 0)
      rack.add(post)
    }
    const cross = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.1, 0.12), rackMat)
    cross.position.y = 1.65
    rack.add(cross)
    for (const [tx, tl] of [[-0.5, 0.9], [0.1, 1.1], [0.6, 0.8]]) {
      const tool = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, tl, 6), new THREE.MeshStandardMaterial({ color: 0x6b4a2e, roughness: 0.9 }))
      tool.position.set(tx, 1.65 - tl / 2, 0.02)
      rack.add(tool)
    }
    const can = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.42, 0.3), new THREE.MeshStandardMaterial({ color: 0xf2a65a, roughness: 0.6 }))
    can.position.set(0.2, 0.21, 0.35)
    rack.add(can)
    rack.position.set(-halfL + 2.4, 0.36, halfW - 1)
    g.add(rack)
  }

  if (label) {
    const el = document.createElement('div')
    el.className = 'scene-label'
    const dot = document.createElement('span')
    dot.className = 'dot'
    el.appendChild(dot)
    el.appendChild(document.createTextNode(label))
    const obj = new CSS2DObject(el)
    obj.position.set(0, ridgeH + 2.2, 0)
    g.add(obj)
  }

  const cGreen = new THREE.Color(0x3f8f3a), cRed = new THREE.Color(0xd93b2b), cTmp = new THREE.Color()

  out.update = (gh, soil, dt, night = 0, sensor = null) => {
    // 遮阳帘
    for (const s of out.shades) s.scale.y = Math.max(0.001, gh.shadeDeploy)
    // 补光灯
    out.lightsOn = THREE.MathUtils.lerp(out.lightsOn, gh.lightsOn ? 1 : 0, Math.min(1, dt * 4))
    for (const m of out.lightBars) m.emissiveIntensity = out.lightsOn * 1.8
    for (const pl of out.pointLights) pl.intensity = out.lightsOn * 26
    if (out.secLights) for (const sl of out.secLights) sl.intensity = night * 4
    // 风机
    const spin = gh.fansOn ? 14 : 0
    for (const f of out.fans) f.rotation.z += dt * spin
    // 滴灌可视化
    for (const d of out.dripLines) d.material.emissive.setHex(0x2f8fb0), d.material.emissiveIntensity = gh.irrigating ? 0.5 + Math.sin(performance.now() / 180) * 0.4 : 0
    for (const sm of out.substrateMats) sm.color.lerp(new THREE.Color(soil > 55 ? 0x33241a : 0x5a4230), Math.min(1, dt * 2))
    if (out.led) out.led.material.emissiveIntensity = 0.6 + Math.sin(performance.now() / 400) * 0.4
    // 土壤传感器：屏幕常亮微闪，进入大棚视角时显示读数牌
    if (out.sensorScreen) out.sensorScreen.emissiveIntensity = 0.9 + Math.sin(performance.now() / 500) * 0.3
    if (out.sensorTx) out.sensorTx.emissiveIntensity = 1.4 + Math.sin(performance.now() / 220) * 1.0
    if (out.sensorTag) {
      if (sensor) {
        const now = performance.now()
        if (out.sensorTag.style.display === 'none' || now - (out._tagT || 0) > 400) {
          out._tagT = now
          out.sensorTag.textContent = ''
          const b = document.createElement('b')
          b.textContent = '土壤传感器 S-01'
          out.sensorTag.appendChild(b)
          for (const [k, v] of [
            ['土温', sensor.temp.toFixed(1) + '°C'],
            ['含水', sensor.moisture.toFixed(0) + '%'],
            ['EC', sensor.ec.toFixed(1) + ' mS'],
            ['pH', sensor.ph.toFixed(1)]
          ]) {
            const s = document.createElement('span')
            s.appendChild(document.createTextNode(k + ' '))
            const em = document.createElement('i')
            em.textContent = v
            s.appendChild(em)
            out.sensorTag.appendChild(s)
          }
        }
        out.sensorTag.style.display = ''
      } else out.sensorTag.style.display = 'none'
    }
    // 作物生长
    for (const { row, plants } of out.plants) {
      const gg = row.crop.g
      const h = 0.12 + gg * 2.2
      for (const p of plants) {
        p.stem.scale.y = h
        p.stem.position.y = h / 2
        const ls = Math.max(0.001, (gg - 0.05) * 1.5)
        for (let l = 0; l < p.leaves.length; l++) {
          const leaf = p.leaves[l]
          leaf.scale.setScalar(ls * (0.8 + l * 0.12))
          leaf.position.y = h * (0.45 + l * 0.22)
        }
        const flowering = gg >= 0.58 && gg < 0.8
        p.flowers.forEach((f) => { f.visible = flowering; f.position.y = h * 0.85 })
        const ft = THREE.MathUtils.clamp((gg - 0.72) / 0.28, 0, 1)
        for (const fr of p.fruits) {
          fr.mesh.visible = ft > 0.02
          const rip = THREE.MathUtils.clamp((ft - 0.35 - fr.seed * 0.3) / 0.65, 0, 1)
          const size = 0.5 + ft * (0.9 + fr.seed * 0.5)
          fr.mesh.scale.setScalar(size)
          fr.mesh.position.y = h * (0.5 + fr.seed * 0.3)
          cTmp.copy(cGreen).lerp(cRed, rip)
          fr.mat.color.copy(cTmp)
        }
      }
    }
  }

  return out
}
