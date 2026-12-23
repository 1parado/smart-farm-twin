import * as THREE from 'three'
import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js'
import { CROPS, THRESH } from '../../sim/Crop.js'

const clamp = THREE.MathUtils.clamp

// 共享菜园：16 块认领地块，真实播种 / 浇水 / 逐株除草 / 成熟采摘
export function buildGarden(scene, plots) {
  const g = new THREE.Group()
  scene.add(g)

  const bedMat = new THREE.MeshStandardMaterial({ color: 0xc9cdd2, roughness: 0.8 })
  const dry = new THREE.Color(0x9a7957), wet = new THREE.Color(0x423022)

  const leafGeo = new THREE.SphereGeometry(0.3, 7, 5)
  const seedGeo = new THREE.SphereGeometry(0.07, 6, 5)
  const moundGeo = new THREE.SphereGeometry(0.24, 7, 5)
  const cotGeo = new THREE.SphereGeometry(0.1, 6, 5)
  const fruitTomato = new THREE.SphereGeometry(0.14, 8, 6)
  const fruitCuc = new THREE.CylinderGeometry(0.06, 0.09, 0.62, 7)
  const flowerGeo = new THREE.SphereGeometry(0.075, 6, 5)
  const weedGeo = new THREE.ConeGeometry(0.13, 0.55, 5)
  const weedMatA = new THREE.MeshStandardMaterial({ color: 0x2c5e1f, roughness: 1 })
  const weedMatB = new THREE.MeshStandardMaterial({ color: 0x6c7b2c, roughness: 1 })
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x3f8f3a, roughness: 0.85 })
  const cotMat = new THREE.MeshStandardMaterial({ color: 0x9fd65c, roughness: 0.85 })
  const seedMat = new THREE.MeshStandardMaterial({ color: 0xd9b884, roughness: 0.9 })
  const flowerMat = new THREE.MeshStandardMaterial({ color: 0xf5d548, roughness: 0.6, emissive: 0x554400, emissiveIntensity: 0.25 })
  const baseTomatoMat = new THREE.MeshStandardMaterial({ color: 0x6ca63c, roughness: 0.45, emissive: 0x000000 })
  const baseCucMat = new THREE.MeshStandardMaterial({ color: 0x6aa848, roughness: 0.55 })
  const lettuceMat = new THREE.MeshStandardMaterial({ color: 0x74ba4c, roughness: 0.85 })
  const moundMat = new THREE.MeshStandardMaterial({ color: 0x5b4230, roughness: 1 })
  const cTomatoGreen = new THREE.Color(0x6ca63c)
  const cTomatoRed = new THREE.Color(0xe23b28)
  const cCucGreen = new THREE.Color(0x6aa848)
  const cCucRipe = new THREE.Color(0x2b7a35)
  const dropGeo = new THREE.BufferGeometry()
  const dp = []
  for (let i = 0; i < 24; i++) dp.push(0, 0, 0)
  dropGeo.setAttribute('position', new THREE.Float32BufferAttribute(dp, 3))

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

    // 每块地独立的果实材质（避免不同地块成熟状态互相影响）
    const tomatoMat = baseTomatoMat.clone()
    const cucMat = baseCucMat.clone()

    // 播种穴（6 个）：空地显示平土，播种后显示隆起的土堆与种子
    const holes = []
    for (let i = 0; i < 6; i++) {
      const hx = -1.25 + (i % 3) * 1.25
      const hz = -0.72 + Math.floor(i / 3) * 1.44
      const mound = new THREE.Mesh(moundGeo, moundMat)
      mound.scale.set(1, 0.28, 1)
      mound.position.set(hx, 0.42, hz)
      mound.visible = false
      cell.add(mound)
      const seed = new THREE.Mesh(seedGeo, seedMat)
      seed.position.set(hx, 0.47, hz)
      seed.visible = false
      cell.add(seed)
      holes.push({ mound, seed, x: hx, z: hz })
    }

    // 每穴一株作物：子叶 / 叶片 / 花 / 果实按阶段显现
    const plants = []
    for (let i = 0; i < 6; i++) {
      const plant = new THREE.Group()
      plant.position.set(holes[i].x, 0.44, holes[i].z)
      const cot = []
      for (let k = 0; k < 2; k++) {
        const m = new THREE.Mesh(cotGeo, cotMat)
        m.scale.set(1.25, 0.32, 0.85)
        m.position.set(k ? 0.08 : -0.08, 0.04, 0)
        plant.add(m)
        cot.push(m)
      }
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 1, 6), stemMat)
      stem.visible = false
      plant.add(stem)
      const leaves = []
      for (let k = 0; k < 5; k++) {
        const m = new THREE.Mesh(leafGeo, lettuceMat)
        m.visible = false
        plant.add(m)
        leaves.push(m)
      }
      const flower = new THREE.Mesh(flowerGeo, flowerMat)
      flower.visible = false
      plant.add(flower)
      const fruit = new THREE.Mesh(fruitTomato, tomatoMat)
      fruit.visible = false
      plant.add(fruit)
      cell.add(plant)
      plants.push({ group: plant, cot, stem, leaves, flower, fruit })
    }

    // 杂草池（按实体 id 对应每株杂草，拔除后对应模型消失）
    const weeds = []
    for (let i = 0; i < 5; i++) {
      const w = new THREE.Mesh(weedGeo, i % 2 ? weedMatB : weedMatA)
      w.visible = false
      cell.add(w)
      weeds.push(w)
    }

    // 单块浇水水滴
    const drops = new THREE.Points(dropGeo.clone(), new THREE.PointsMaterial({ color: 0x8fd4f2, size: 0.13, transparent: true, opacity: 0 }))
    drops.position.y = 0.42
    cell.add(drops)

    // 地块编号牌 + 状态标签
    if (p.claimed) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.7, 0.08), new THREE.MeshStandardMaterial({ color: 0xe8ecef }))
      post.position.set(1.8, 0.75, 1.4)
      cell.add(post)
      const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.3), new THREE.MeshStandardMaterial({ color: 0x35e0a1, emissive: 0x0a2a1a, roughness: 0.4 }))
      tag.position.set(1.8, 1.05, 1.41)
      cell.add(tag)
    }
    const tagEl = document.createElement('div')
    tagEl.className = 'row-tag plot-tag compact'
    const tagObj = new CSS2DObject(tagEl)
    tagObj.position.set(0, 1.85, 0)
    tagObj.visible = false
    cell.add(tagObj)

    // 农事动作反馈浮字
    const fxEl = document.createElement('div')
    fxEl.className = 'plot-fx'
    const fxObj = new CSS2DObject(fxEl)
    fxObj.position.set(0, 3.15, 0)
    cell.add(fxObj)

    items.push({
      plot: p, soilMat, holes, plants, weeds, drops, tagEl, tagObj, fxEl, tomatoMat, cucMat,
      dry: dry.clone(), wet: wet.clone(), _type: null, _prevG: 0, _waterT: -100, _waterAt: p.wateredAt,
      _fxId: p.fx ? p.fx.id : 0, _fxUntil: 0, _tagT: 0, _expanded: null
    })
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
    const dropGeo2 = new THREE.BufferGeometry()
    const sdp = []
    for (let i = 0; i < 60; i++) sdp.push(0, 0, 0)
    dropGeo2.setAttribute('position', new THREE.Float32BufferAttribute(sdp, 3))
    const drops = new THREE.Points(dropGeo2, new THREE.PointsMaterial({ color: 0x8fd4f2, size: 0.14, transparent: true, opacity: 0 }))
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
  obj.position.set(22, 3.4, 19)
  scene.add(obj)
  const labelObj = obj

  const stageT = (g, type) => {
    const th = THRESH[CROPS[type].stages.length] || THRESH[7]
    let s = 0
    for (let i = th.length - 1; i >= 0; i--) if (g >= th[i]) { s = i; break }
    const a = th[s], b = s + 1 < th.length ? th[s + 1] : 1
    return (s + clamp((g - a) / (b - a), 0, 1)) / (th.length - 1)
  }

  return {
    /** 菜园视角显示全部地块标签；巡园模式只显示当前靠近的地块 */
    showTags(show) { this._showTags = show },
    setFocusPlot(id) { this._focusPlot = id },

    update(soil, irrigating, bugsOn, dt) {
      const now = performance.now()
      // 进入菜园视角/巡园时隐藏大标题，避免与地块标签重叠
      labelObj.visible = !(this._showTags || this._focusPlot)
      for (const it of items) {
        const p = it.plot
        it.soilMat.color.copy(it.dry).lerp(it.wet, clamp((p.moisture - 5) / 85, 0, 1))
        const crop = p.crop
        const type = crop ? crop.type : null
        const planted = !!crop
        const gg = crop ? crop.g : 0
        const t = planted ? stageT(gg, type) : 0

        // 播种土堆与种子：播种后~发芽期可见，之后被植株取代
        const sprout = planted ? clamp((t - 0.01) / 0.13, 0, 1) : 0
        const moundOn = planted && t < 0.3
        for (const h of it.holes) {
          h.mound.visible = moundOn
          h.seed.visible = planted && t < 0.1
          if (h.seed.visible) h.seed.scale.setScalar(1 - t * 6)
        }

        // 单块浇水水花（engine 记录 wateredAt，或全局喷灌开启）
        if (p.wateredAt !== it._waterAt) { it._waterAt = p.wateredAt; it._waterT = now }
        const wetBurst = irrigating || now - it._waterT < 1600
        it.drops.material.opacity = wetBurst ? 0.72 : 0
        if (wetBurst) {
          const pos = it.drops.geometry.attributes.position
          const tt = now / 1000
          for (let i = 0; i < pos.count; i++) {
            const ph = (tt * 1.6 + i / pos.count) % 1
            const a = (i / pos.count) * Math.PI * 2 + it.plot.id
            const r = ph * 1.5
            pos.setX(i, Math.cos(a) * r)
            pos.setZ(i, Math.sin(a) * r)
            pos.setY(i, 1.3 - ph * ph * 1.28)
          }
          pos.needsUpdate = true
        }

        // 果实颜色按品种与成熟度渐变（每块地独立材质）
        if (type === 'tomato') {
          const redK = crop.ripe ? 1 : clamp((t - 0.86) / 0.14, 0, 1) * 0.6
          it.tomatoMat.color.copy(cTomatoGreen).lerp(cTomatoRed, redK)
          it.tomatoMat.emissive.setHex(crop.ripe ? 0x4a1008 : 0x000000)
          it.tomatoMat.emissiveIntensity = crop.ripe ? 0.45 : 0
        } else if (type === 'cucumber') {
          it.cucMat.color.copy(cCucGreen).lerp(cCucRipe, crop.ripe ? 1 : clamp((t - 0.82) / 0.18, 0, 1) * 0.55)
        }

        for (const pl of it.plants) {
          const show = planted && sprout > 0.02
          pl.group.visible = show
          if (!show) continue

          if (type === 'lettuce') {
            // 生菜：子叶 → 莲座 → 结球
            const rosette = clamp((t - 0.14) / 0.52, 0, 1)
            const head = clamp((t - 0.68) / 0.32, 0, 1)
            pl.stem.visible = false
            pl.cot.forEach((m, k) => {
              m.visible = rosette < 0.75
              m.scale.set(1.25 * sprout, 0.32 * sprout, 0.85 * sprout)
              m.position.set(k ? 0.07 : -0.07, 0.04, 0)
              m.rotation.z = k ? -0.35 : 0.35
            })
            pl.leaves.forEach((m, k) => {
              const open = clamp((rosette - k * 0.07) / 0.45, 0, 1)
              m.visible = open > 0.02
              const s = Math.max(0.001, open * (0.75 + head * 0.4))
              m.scale.set(s * (1 - head * 0.22), s * (0.3 + head * 0.65), s * 0.72)
              const a = (k / 5) * Math.PI * 2
              m.position.set(Math.cos(a) * (0.16 - head * 0.06) * open, 0.05 + open * 0.07 + head * 0.12, Math.sin(a) * (0.16 - head * 0.06) * open)
              m.rotation.y = -a
            })
            pl.flower.visible = false
            pl.fruit.visible = false
          } else {
            // 番茄 / 黄瓜：主茎 → 分枝叶 → 开花 → 结果
            const maxH = type === 'cucumber' ? 1.65 : 1.45
            const h = (0.03 + t * maxH) * sprout
            const leafOn = clamp((t - 0.16) / 0.25, 0, 1)
            const flowerOn = t >= 0.56 && t < 0.8
            const fruitOn = clamp((t - 0.72) / 0.28, 0, 1)
            pl.stem.visible = true
            pl.stem.scale.set(0.85 + t * 0.3, Math.max(0.001, h), 0.85 + t * 0.3)
            pl.stem.position.y = h / 2
            pl.cot.forEach((m, k) => {
              m.visible = t < 0.34
              m.scale.set(1.25 * sprout, 0.32 * sprout, 0.85 * sprout)
              m.position.set(k ? 0.08 : -0.08, Math.max(0.03, h * 0.6), 0)
              m.rotation.z = k ? -0.4 : 0.4
            })
            pl.leaves.forEach((m, k) => {
              const open = clamp((leafOn - k * 0.12) / 0.5, 0, 1)
              m.visible = open > 0.02
              const side = k % 2 ? 1 : -1
              const s = Math.max(0.001, open * (0.72 + t * 0.25))
              m.scale.set(s, s * 0.3, s * 0.85)
              m.position.set(side * (0.13 + s * 0.1), h * (0.25 + k * 0.14), side * 0.04)
              m.rotation.z = -side * 0.22
            })
            pl.flower.visible = flowerOn
            pl.flower.position.set(0.15, Math.max(0.05, h * 0.6), 0)
            pl.fruit.visible = fruitOn > 0.02
            pl.fruit.geometry = type === 'cucumber' ? fruitCuc : fruitTomato
            pl.fruit.material = type === 'cucumber' ? it.cucMat : it.tomatoMat
            if (type === 'cucumber') {
              const len = 0.3 + fruitOn * 0.9
              pl.fruit.scale.set(0.6 + fruitOn * 0.4, len, 0.6 + fruitOn * 0.4)
              pl.fruit.position.set(0.16, Math.max(0.08, h * 0.55) - len * 0.28, 0)
            } else {
              pl.fruit.scale.setScalar(0.5 + fruitOn * 0.85)
              pl.fruit.position.set(0.17, Math.max(0.08, h * 0.52), 0)
            }
          }
        }

        // 实体杂草：与 engine 的 weeds[] 一一对应，拔哪株哪株消失
        it.weeds.forEach((w, i) => {
          const weed = p.weeds[i]
          w.visible = !!weed
          if (weed) {
            w.material = weed.kind ? weedMatB : weedMatA
            w.position.set(weed.x, 0.42 + weed.size * 0.28, weed.z)
            w.scale.set(weed.size, weed.size, weed.size)
            w.rotation.z = (weed.id % 5 - 2) * 0.08
          }
        })

        // 农事动作浮字反馈
        const fxId = p.fx ? p.fx.id : 0
        if (fxId !== it._fxId) {
          it._fxId = fxId
          it._fxUntil = now + 1600
          it.fxEl.textContent = p.fx.text || ''
          it.fxEl.className = 'plot-fx show ' + (p.fx.type || '')
          // 强制重排以重新触发动画
          void it.fxEl.offsetWidth
          it.fxEl.classList.add('pop')
        }
        if (now > it._fxUntil && it.fxEl.classList.contains('show')) {
          it.fxEl.className = 'plot-fx'
        }

        // 标签：菜园视角显示紧凑标签；巡园/选中地块显示完整信息
        const focus = this._focusPlot === p.id
        const showTag = it.tagEl && (this._showTags || focus)
        if (showTag) {
          const expanded = focus
          if (it._type !== type || it._prevG !== gg || it._expanded !== expanded || now - it._tagT > 500) {
            it._type = type; it._prevG = gg; it._tagT = now; it._expanded = expanded
            it.tagEl.className = 'row-tag plot-tag ' + (expanded ? 'expanded' : 'compact')
            if (!p.claimed) {
              it.tagEl.innerHTML = `<b>#${p.id} 待认领</b>`
            } else if (expanded) {
              const label = !crop ? `#${p.id} 空地 · 可播种`
                : `#${p.id} ${CROPS[type].icon}${CROPS[type].name} · ${crop.stageName} ${Math.round(gg * 100)}%`
              const sub = `💧${Math.round(p.moisture)}%` + (p.weeds.length ? ` · 🌿${p.weeds.length}株草` : '') + (crop && crop.ripe ? ' · ✅可采摘' : '')
              it.tagEl.innerHTML = `<b>${label}</b><span>${sub}</span><div class="row-prog"><i style="width:${(gg * 100).toFixed(1)}%;background:${crop && crop.ripe ? '#f5c86b' : crop ? CROPS[type].color : '#5d6b77'}"></i></div>`
            } else {
              const label = !crop ? `#${p.id} 空地`
                : `#${p.id} ${CROPS[type].icon} ${Math.round(gg * 100)}%`
              const dot = crop && crop.ripe ? ' ✅' : p.weeds.length ? ' 🌿' : ''
              it.tagEl.innerHTML = `<b>${label}${dot}</b><div class="row-prog"><i style="width:${(gg * 100).toFixed(1)}%;background:${crop && crop.ripe ? '#f5c86b' : crop ? CROPS[type].color : '#5d6b77'}"></i></div>`
            }
          }
          it.tagObj.visible = true
        } else {
          it.tagObj.visible = false
        }
      }
      for (const s of sprinklers) {
        s.arm.rotation.y += dt * (irrigating ? 5 : 0)
        s.drops.material.opacity = irrigating ? 0.8 : 0
        if (irrigating) {
          const pos = s.drops.geometry.attributes.position
          const t = now / 1000 + s.seed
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
      const bugPulse = bugsOn ? 1.8 + Math.sin(now / 500) * 0.5 : 0
      for (const b of bugLamps) {
        b.head.emissiveIntensity = bugPulse
        b.glow.material.opacity = bugsOn ? 0.25 + Math.sin(now / 500) * 0.1 : 0
      }
    }
  }
}
