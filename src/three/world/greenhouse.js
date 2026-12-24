import * as THREE from 'three'
import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js'
import { CROPS, THRESH } from '../../sim/Crop.js'

const clamp = THREE.MathUtils.clamp

const MAT = {
  glass: new THREE.MeshPhysicalMaterial({ color: 0xcfe8ef, transparent: true, opacity: 0.2, roughness: 0.08, metalness: 0, side: THREE.DoubleSide, depthWrite: false }),
  frame: new THREE.MeshStandardMaterial({ color: 0xd4dade, roughness: 0.35, metalness: 0.75 }),
  shade: new THREE.MeshStandardMaterial({ color: 0x39424a, roughness: 0.95 }),
  concrete: new THREE.MeshStandardMaterial({ color: 0xb9bec4, roughness: 0.9 }),
  channel: new THREE.MeshStandardMaterial({ color: 0xeef2f4, roughness: 0.5 }),
  substrate: new THREE.MeshStandardMaterial({ color: 0x4a3526, roughness: 1 }),
  stem: new THREE.MeshStandardMaterial({ color: 0x3f8f3a, roughness: 0.8 }),
  stemCuc: new THREE.MeshStandardMaterial({ color: 0x4b9b3e, roughness: 0.8 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x2f7d33, roughness: 0.85 }),
  leafCuc: new THREE.MeshStandardMaterial({ color: 0x459b3a, roughness: 0.8 }),
  cot: new THREE.MeshStandardMaterial({ color: 0x9fd65c, roughness: 0.85 }),
  lettuceLeafBase: new THREE.MeshStandardMaterial({ color: 0x9ed46a, roughness: 0.85 }),
  lettuceHead: new THREE.MeshStandardMaterial({ color: 0xb9e07a, roughness: 0.8 }),
  flower: new THREE.MeshStandardMaterial({ color: 0xf2d33c, roughness: 0.6, emissive: 0x554400, emissiveIntensity: 0.2 }),
  cucumberFlower: new THREE.MeshStandardMaterial({ color: 0xffd83b, roughness: 0.55, emissive: 0x6b5500, emissiveIntensity: 0.25 }),
  cucumberFruit: new THREE.MeshStandardMaterial({ color: 0x2c7a35, roughness: 0.55 })
}

/**
 * 文洛式玻璃温室：遮阳帘 / 补光灯带 / 环流风机 / NFT 栽培架（番茄、黄瓜、生菜）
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
    roof.rotation.x = sz * (Math.PI / 2 + ang)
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

  // —— 屋顶天窗（屋脊两侧顶掀式，开合角度由 gh.ventOpen 驱动）——
  // 铰链放在屋脊下方，沿屋面方向布置；打开时向屋脊外侧掀开形成通风口
  const vents = []
  const ventGeo = new THREE.PlaneGeometry(length - 1.2, slopeLen * 0.42)
  ventGeo.translate(0, slopeLen * 0.21, 0)
  for (const sz of [-1, 1]) {
    const hinge = new THREE.Group()
    hinge.position.set(0, ridgeH + 0.42, sz * 0.18)
    hinge.rotation.x = sz * (Math.PI / 2 + ang)
    const panel = new THREE.Mesh(ventGeo, new THREE.MeshPhysicalMaterial({
      color: 0xbddfe8, transparent: true, opacity: 0.42, roughness: 0.08, metalness: 0.1, side: THREE.DoubleSide, depthWrite: false
    }))
    // 天窗铝框（底边 + 两侧）
    const frame = new THREE.Mesh(new THREE.BoxGeometry(length - 1.2, 0.09, 0.09), MAT.frame)
    frame.position.set(0, slopeLen * 0.42, 0)
    panel.add(frame)
    for (const fx of [-(length - 1.2) / 2, (length - 1.2) / 2]) {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.09, slopeLen * 0.42, 0.09), MAT.frame)
      side.position.set(fx, slopeLen * 0.21, 0)
      panel.add(side)
    }
    hinge.add(panel)
    g.add(hinge)
    vents.push({ hinge, panel, sz })
  }

  // —— 外遮阳帘：从檐口向屋脊展开 ——
  const shades = []
  for (const sz of [-1, 1]) {
    const geo = new THREE.PlaneGeometry(length - 0.4, slopeLen)
    geo.translate(0, slopeLen / 2, 0)
    const holder = new THREE.Group()
    holder.position.set(0, wallH + 0.45, sz * halfW)
    holder.rotation.x = sz * (ang - Math.PI / 2)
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

  const out = { group: g, shades, vents, lightsOn: 0, fans: [], lightBars: [], pointLights: [], plants: [], rows: [], dripLines: [], substrateMats: [] }
  let buildRowPlants = null

  if (detail) {
    // 共享植株几何（换茬重建时不重复分配）
    const PGeo = {
      stem: new THREE.CylinderGeometry(0.03, 0.045, 1, 6),
      leaf: new THREE.SphereGeometry(0.3, 8, 6),
      cot: new THREE.SphereGeometry(0.09, 6, 5),
      flower: new THREE.SphereGeometry(0.065, 6, 5),
      cucumberFlower: new THREE.ConeGeometry(0.085, 0.13, 6),
      tomato: new THREE.SphereGeometry(0.12, 8, 6),
      cucumber: new THREE.CylinderGeometry(0.055, 0.08, 0.6, 7),
      head: new THREE.SphereGeometry(0.3, 10, 8)
    }

    // 按品种为一行生成植株；换茬时清空重建（out.update 会调用，故提升到外层）
    buildRowPlants = (entry, rx) => {
      for (const p of entry.plants) entry.group.remove(p.plant)
      if (entry.mats) for (const m of entry.mats) m.dispose()
      entry.plants = []
      entry.mats = []
      entry.pop = 0
      const type = entry.type
      const Z0 = -6, STEP = 1.34, COUNT = 10

      if (type === 'lettuce') {
        const lm = MAT.lettuceLeafBase.clone()
        const hm = new THREE.MeshStandardMaterial({ color: 0xc6e58d, roughness: 0.8 })
        entry.leafMat = lm
        entry.mats.push(lm, hm)
        for (let i = 0; i < COUNT; i++) {
          const plant = new THREE.Group()
          plant.position.set(rx, 0.99, Z0 + i * STEP)
          const cot = []
          for (let c = 0; c < 2; c++) {
            const m = new THREE.Mesh(PGeo.cot, MAT.cot)
            m.scale.set(1.2, 0.35, 0.85)
            plant.add(m)
            cot.push(m)
          }
          const leaves = []
          for (let l = 0; l < 8; l++) {
            const leaf = new THREE.Mesh(PGeo.leaf, lm)
            const a = (l / 8) * Math.PI * 2
            leaf.position.set(Math.cos(a) * 0.24, 0, Math.sin(a) * 0.24)
            leaf.rotation.y = -a
            plant.add(leaf)
            leaves.push({ mesh: leaf, a, inner: l >= 5 })
          }
          const head = new THREE.Mesh(PGeo.head, hm)
          head.visible = false
          plant.add(head)
          entry.group.add(plant)
          entry.plants.push({ plant, cot, leaves, head, seed: Math.random() })
        }
      } else {
        const cuc = type === 'cucumber'
        const fMat = cuc ? MAT.cucumberFlower : MAT.flower
        for (let i = 0; i < COUNT; i++) {
          const plant = new THREE.Group()
          plant.position.set(rx, 1.0, Z0 + i * STEP)
          const stem = new THREE.Mesh(PGeo.stem, cuc ? MAT.stemCuc : MAT.stem)
          plant.add(stem)
          const cot = []
          for (let c = 0; c < 2; c++) {
            const m = new THREE.Mesh(PGeo.cot, MAT.cot)
            m.scale.set(1.3, 0.32, 0.9)
            plant.add(m)
            cot.push(m)
          }
          const leaves = []
          const nLeaf = cuc ? 6 : 5
          for (let l = 0; l < nLeaf; l++) {
            const leaf = new THREE.Mesh(PGeo.leaf, cuc ? MAT.leafCuc : MAT.leaf)
            leaf.rotation.y = (l % 2 ? 1 : -1) * 0.55
            plant.add(leaf)
            leaves.push({ mesh: leaf, side: l % 2 ? 1 : -1, at: 0.2 + l * (cuc ? 0.055 : 0.075) })
          }
          const flowers = []
          for (let f = 0; f < 3; f++) {
            const fl = new THREE.Mesh(cuc ? PGeo.cucumberFlower : PGeo.flower, fMat)
            fl.visible = false
            if (cuc) fl.rotation.z = Math.PI
            plant.add(fl)
            flowers.push({ mesh: fl, at: 0.6 + f * 0.03 })
          }
          const fruits = []
          const fMats = []
          for (let f = 0; f < 4; f++) {
            const fm = cuc ? MAT.cucumberFruit : new THREE.MeshStandardMaterial({ color: 0x4f9e3a, roughness: 0.42 })
            const fr = new THREE.Mesh(cuc ? PGeo.cucumber : PGeo.tomato, fm)
            fr.visible = false
            plant.add(fr)
            fruits.push({ mesh: fr, mat: cuc ? null : fm, seed: Math.random(), side: f % 2 ? 1 : -1 })
            if (!cuc) fMats.push(fm)
          }
          entry.mats.push(...fMats)
          entry.group.add(plant)
          entry.plants.push({ plant, stem, cot, leaves, flowers, fruits, seed: Math.random() })
        }
      }
    }

    // 栽培行（NFT 渠道 + 作物）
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

      // 作物植株（番茄 / 黄瓜 / 生菜）+ 品种标签
      const rowG = new THREE.Group()
      g.add(rowG)
      const entry = { row, group: rowG, rx, type: row.type, plants: [], leafMat: null }
      buildRowPlants(entry, rx)
      const tagEl = document.createElement('div')
      tagEl.className = 'row-tag'
      const tagObj = new CSS2DObject(tagEl)
      tagObj.position.set(rx, 3.45, 6.9)
      tagObj.visible = false
      g.add(tagObj)
      entry.tagEl = tagEl
      entry.tagObj = tagObj
      entry._tagTx = ''
      entry.pop = 0
      out.plants.push(entry)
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
    const tagObj = new CSS2DObject(tagEl)
    tagObj.position.set(-10.4, 2.15, -4.2)
    tagObj.visible = false
    g.add(tagObj)
    out.sensorTag = tagEl
    out.sensorTagObj = tagObj
    out.sensorScreen = sScreenMat
    out.sensorTx = sTx.material

    // 天窗状态牌（仅温室视角显示）
    const ventTagEl = document.createElement('div')
    ventTagEl.className = 'sensor-tag vent-tag'
    const ventTagObj = new CSS2DObject(ventTagEl)
    ventTagObj.position.set(0, ridgeH + 1.25, 0)
    ventTagObj.visible = false
    g.add(ventTagObj)
    out.ventTag = ventTagEl
    out.ventTagObj = ventTagObj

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

  const cGreen = new THREE.Color(0x4f9e3a), cRed = new THREE.Color(0xe23b28), cTmp = new THREE.Color()
  const cLettuceYoung = new THREE.Color(0x9ed46a), cLettuceMature = new THREE.Color(0x4c9e42)

  // 阶段内平滑插值（0..1），避免阶段切换时形态跳变
  const stageT = (g, type) => {
    const th = THRESH[CROPS[type].stages.length] || THRESH[7]
    let s = 0
    for (let i = th.length - 1; i >= 0; i--) if (g >= th[i]) { s = i; break }
    const a = th[s], b = s + 1 < th.length ? th[s + 1] : 1
    return (s + clamp((g - a) / (b - a), 0, 1)) / (th.length - 1)
  }

  out.update = (gh, soil, dt, night = 0, sensor = null) => {
    // 屋顶天窗：沿屋面闭合，按开合度向屋脊外侧顶掀
    const vo = clamp(gh.ventOpen || 0, 0, 1)
    for (const v of out.vents) {
      v.hinge.rotation.x = v.sz * (Math.PI / 2 + ang - vo * 0.95)
      v.panel.material.opacity = 0.38 + vo * 0.12
    }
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
      if (out.sensorTagObj) out.sensorTagObj.visible = !!sensor
      if (sensor) {
        const now = performance.now()
        if (now - (out._tagT || 0) > 400) {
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
      }
    }
    // 天窗状态牌（温室视角）
    if (out.ventTag) {
      if (out.ventTagObj) out.ventTagObj.visible = !!sensor
      if (sensor) {
        const now = performance.now()
        if (now - (out._ventTagT || 0) > 350) {
          out._ventTagT = now
          const open = gh.ventMode === 'open'
          out.ventTag.classList.toggle('open', open)
          out.ventTag.textContent = ''
          const b = document.createElement('b')
          b.textContent = `🪟 天窗${open ? '开启 ' + Math.round(vo * 100) + '%' : '关闭'}`
          out.ventTag.appendChild(b)
          const line = document.createElement('span')
          line.textContent = `棚内 ${gh.temp.toFixed(1)}℃ / ${gh.humidity.toFixed(0)}% · ${gh.ventReason}`
          out.ventTag.appendChild(line)
        }
      }
    }
    // 作物生长（三品种各自的形态变化；采收换茬后自动重建）
    const showTag = !!sensor
    for (const entry of out.plants) {
      if (entry.row.type !== entry.type) {
        entry.type = entry.row.type
        buildRowPlants(entry, entry.rx)
      }
      const crop = entry.row.crop
      const gg = crop.g
      const t = stageT(gg, entry.type) // 0..1 连续的阶段进度
      if (showTag) {
        const tx = crop.ripe
          ? `🧺 ${CROPS[entry.type].name}已成熟 · 可采摘 ${Math.round(gg * 100)}%`
          : `${CROPS[entry.type].icon} ${CROPS[entry.type].name} · ${crop.stageName} ${Math.round(gg * 100)}%`
        if (tx !== entry._tagTx) {
          entry._tagTx = tx
          entry.tagEl.innerHTML = ''
          const b = document.createElement('b')
          b.textContent = tx
          entry.tagEl.appendChild(b)
          const bar = document.createElement('div')
          bar.className = 'row-prog'
          const fill = document.createElement('i')
          fill.style.width = (gg * 100).toFixed(1) + '%'
          fill.style.background = crop.ripe ? '#f5c86b' : CROPS[entry.type].color
          bar.appendChild(fill)
          entry.tagEl.appendChild(bar)
        }
        if (entry.tagObj) entry.tagObj.visible = true
      } else if (entry.tagObj) entry.tagObj.visible = false

      // 换茬后的破土/生长动画：新一茬从基质里逐渐长出
      if (entry._prevG !== undefined && gg < entry._prevG - 0.2) entry.pop = 1
      entry._prevG = gg
      if (entry.pop > 0) entry.pop = Math.max(0, entry.pop - dt * 0.6)
      const emerge = 1 - entry.pop

      if (entry.type === 'lettuce') {
        // 生菜：播种→两片子叶→莲座外叶→内叶卷曲结球
        const sprout = clamp((t - 0.01) / 0.14, 0, 1) * emerge
        const rosette = clamp((t - 0.14) / 0.52, 0, 1)
        const head = clamp((t - 0.68) / 0.32, 0, 1)
        entry.leafMat.color.copy(cLettuceYoung).lerp(cLettuceMature, clamp((t - 0.2) / 0.7, 0, 1))
        for (const p of entry.plants) {
          const v = 0.92 + p.seed * 0.16
          p.cot.forEach((m, k) => {
            m.visible = sprout > 0.02 && rosette < 0.85
            m.scale.set(1.2 * sprout, 0.35 * sprout, 0.85 * sprout)
            m.position.set(k ? 0.07 : -0.07, 0.04 + sprout * 0.03, 0)
            m.rotation.z = k ? -0.35 : 0.35
          })
          for (const l of p.leaves) {
            const open = l.inner ? clamp((rosette - 0.45) / 0.55, 0, 1) : clamp((rosette - l.a * 0.008) / 0.5, 0, 1)
            const s = Math.max(0.001, open * v)
            l.mesh.visible = open > 0.02
            l.mesh.scale.set(s * (1 - head * 0.25), s * (0.28 + head * 0.7), s * 0.62)
            l.mesh.position.set(Math.cos(l.a) * (0.24 - head * 0.1) * (l.inner ? 0.45 : 1) * open,
              0.02 + open * 0.08 + (l.inner ? head * 0.14 : 0),
              Math.sin(l.a) * (0.24 - head * 0.1) * (l.inner ? 0.45 : 1) * open)
            l.mesh.rotation.y = -l.a
          }
          p.head.visible = head > 0.08
          const hs = Math.max(0.001, head * v)
          p.head.scale.set(hs * 0.82, hs * (0.78 + head * 0.3), hs * 0.82)
          p.head.position.y = 0.1 + head * 0.16
        }
      } else {
        const cuc = entry.type === 'cucumber'
        const maxH = cuc ? 2.75 : 2.35
        const h = (0.02 + t * maxH) * emerge
        const sprout = clamp((t - 0.01) / 0.13, 0, 1) * emerge
        const leafStart = cuc ? 0.14 : 0.16
        const flowering = t >= (cuc ? 0.55 : 0.58) && t < (cuc ? 0.78 : 0.8)
        const ft = clamp((t - (cuc ? 0.74 : 0.76)) / (cuc ? 0.26 : 0.24), 0, 1)
        for (const p of entry.plants) {
          const v = 0.9 + p.seed * 0.2
          p.stem.scale.set(0.85 + t * 0.35, Math.max(0.001, h * v), 0.85 + t * 0.35)
          p.stem.position.y = h * v / 2
          p.cot.forEach((m, k) => {
            m.visible = sprout > 0.02 && t < 0.35
            m.scale.set(1.3 * sprout, 0.32 * sprout, 0.9 * sprout)
            m.position.set(k ? 0.08 : -0.08, Math.max(0.02, h * 0.6), 0)
            m.rotation.z = k ? -0.4 : 0.4
          })
          for (const l of p.leaves) {
            const open = clamp((t - leafStart - l.at * 0.18) / 0.18, 0, 1) * emerge
            l.mesh.visible = open > 0.02
            const size = Math.max(0.001, open * v * (cuc ? 0.82 : 1.0))
            l.mesh.scale.set(size, size * (cuc ? 0.3 : 0.34), size * (cuc ? 0.9 : 0.85))
            l.mesh.position.set(l.side * (0.14 + size * 0.16), h * v * l.at, (l.side > 0 ? 0.06 : -0.06))
            l.mesh.rotation.z = -l.side * 0.22
          }
          for (const f of p.flowers) {
            f.mesh.visible = flowering
            f.mesh.scale.setScalar(0.75 + p.seed * 0.4)
            f.mesh.position.set(f.side * 0.16, Math.max(0.05, h * v * f.at), 0)
          }
          for (const fr of p.fruits) {
            fr.mesh.visible = ft > 0.02
            if (cuc) {
              // 黄瓜：细长瓜条由短变长、下垂
              const len = 0.3 + ft * 1.25
              fr.mesh.scale.set(0.55 + ft * 0.5, len, 0.55 + ft * 0.5)
              fr.mesh.position.set(fr.side * 0.18, Math.max(0.05, h * v * (0.45 + fr.seed * 0.3)) - len * 0.26, 0)
              fr.mesh.rotation.z = fr.side * 0.12
            } else {
              // 番茄：青果膨大 → 分批转红成熟
              const rip = clamp((ft - 0.3 - fr.seed * 0.35) / 0.6, 0, 1)
              const size = 0.45 + ft * (0.95 + fr.seed * 0.5)
              fr.mesh.scale.setScalar(size)
              fr.mesh.position.set(fr.side * 0.2, Math.max(0.05, h * v * (0.4 + fr.seed * 0.35)), 0)
              cTmp.copy(cGreen).lerp(cRed, rip)
              fr.mat.color.copy(cTmp)
            }
          }
        }
      }
    }
  }

  return out
}
