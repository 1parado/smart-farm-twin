import * as THREE from 'three'
import { engine } from '../sim/engine.js'
import { farm, setNear, setNearPlot, openDevice, closeDevice, interactPlot } from '../store/farmStore.js'
import { SceneManager } from './SceneManager.js'
import { PlayerControls } from './PlayerControls.js'
import { Sky } from './Sky.js'
import { buildTerrain, buildProps } from './world/terrain.js'
import { buildGreenhouse } from './world/greenhouse.js'
import { buildGarden } from './world/garden.js'
import { DEVICES } from './world/devices.js'

export const VIEWS = {
  overview: { pos: [78, 58, 92], target: [0, 2, 0] },
  greenhouse: { pos: [-34.5, 2.1, 7.2], target: [-34.5, 2.6, -7] },
  garden: { pos: [22, 13, 40], target: [22, 0.5, 17] }
}

// 监控模拟机位（对应场景里的监控杆）
const SUR_CAMS = {
  '01': { pos: [4, 5, 18], look: [-25, 3.5, 2] },     // 温室正面
  '02': { pos: [31, 5, 27], look: [21, 0.8, 17] }     // 田间监控（菜园）
}

function buildWorker(scene) {
  const g = new THREE.Group()
  const skin = new THREE.MeshStandardMaterial({ color: 0xe8b98a, roughness: 0.8 })
  const cloth = new THREE.MeshStandardMaterial({ color: 0x2f6fb0, roughness: 0.85 })
  const pants = new THREE.MeshStandardMaterial({ color: 0x27313c, roughness: 0.9 })
  const hatMat = new THREE.MeshStandardMaterial({ color: 0xf2d33c, roughness: 0.7 })

  const legs = new THREE.Group()
  for (const sx of [-0.14, 0.14]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.7, 8), pants)
    leg.position.set(sx, 0.35, 0)
    legs.add(leg)
  }
  g.add(legs)
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.75, 0.32), cloth)
  torso.position.y = 1.08; torso.castShadow = true
  g.add(torso)
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), skin)
  head.position.y = 1.68
  g.add(head)
  const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.06, 12), hatMat)
  hat.position.y = 1.8
  g.add(hat)
  const hatTop = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.14, 12), hatMat)
  hatTop.position.y = 1.88
  g.add(hatTop)
  const arms = []
  for (const sx of [-0.34, 0.34]) {
    const arm = new THREE.Group()
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.62, 8), cloth)
    mesh.position.y = -0.31
    arm.add(mesh)
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), skin)
    hand.position.y = -0.62
    arm.add(hand)
    arm.position.set(sx, 1.42, 0)
    g.add(arm)
    arms.push(arm)
  }
  scene.add(g)
  return { mesh: g, arms, legs }
}

export class FarmScene {
  constructor(container) {
    this.mgr = new SceneManager(container)
    this.scene = this.mgr.scene
    this.sky = new Sky(this.scene)

    this.terrain = buildTerrain(this.scene)
    this.props = buildProps(this.scene)
    this.ghA = buildGreenhouse(this.scene, { cx: -25, cz: 0, length: 30, width: 16, detail: true, label: '智慧温室', rows: engine.gh.rows })
    this.ghB = buildGreenhouse(this.scene, { cx: -25, cz: -26, length: 26, width: 12, wallH: 3.2, ridgeH: 5.4, detail: false })
    this.garden = buildGarden(this.scene, engine.garden.plots)
    this.worker = buildWorker(this.scene)
    this.workerPos = new THREE.Vector3(engine.worker.x, 0, engine.worker.z)

    this.view = 'overview'
    this.tour = false
    this._t = 0
    this.surActive = false
    this.surFrames = 0
    this.surCamKey = '01'

    this.patrol = false
    this._savedCam = null
    this._nearId = null
    this._nearPlot = null
    this._tick = 0
    this._workAnim = 0
    this.player = new PlayerControls({
      mgr: this.mgr,
      workerMesh: this.worker.mesh,
      workerPos: this.workerPos,
      dom: this.mgr.renderer.domElement,
      onInteract: () => {
        if (this._nearPlot) {
          const p = engine.getPlot(this._nearPlot)
          if (p) {
            // 面向地块并播放劳作动作
            this.worker.mesh.rotation.y = Math.atan2(p.x - this.workerPos.x, p.z - this.workerPos.z)
            this._workAnim = 0.75
          }
          interactPlot(this._nearPlot)
        } else if (this._nearId) openDevice(this._nearId)
      },
      onEscape: () => closeDevice(),
      onManualMove: () => { farm.focusPlot = null }
    })
    window.__farmScene = this
    window.__farmEngine = engine
  }

  setPatrolMode(on) {
    if (on === this.patrol) return
    this.patrol = on
    engine.setPlayerMode(on)
    closeDevice()
    this._setNear(null)
    setNearPlot(null)
    if (on) {
      this._savedCam = { pos: this.mgr.camera.position.toArray(), target: this.mgr.controls.target.toArray() }
      this.mgr.controls.autoRotate = false
      this.mgr.controls.enabled = false
      if (this.tour) { this.tour = false; farm.tour = false }
      // 从菜园视角进入巡园时，直接把园丁带到菜园旁，方便立即操作
      if (this.view === 'garden') this.player.warp(21.5, 23.6)
      this.player.begin()
    } else {
      this.player.active = false
      const c = this._savedCam || VIEWS[this.view] || VIEWS.overview
      this.mgr.flyTo(c.pos, c.target, 1.2, () => { this.mgr.controls.enabled = true })
    }
  }

  _setNear(id) {
    if (id === this._nearId) return
    this._nearId = id
    setNear(id)
  }

  _setNearPlot(id) {
    if (id === this._nearPlot) return
    this._nearPlot = id
    setNearPlot(id)
  }

  /** 巡园模式：让园丁自动走向指定地块旁 */
  walkToPlot(id) {
    const p = engine.getPlot(id)
    if (!p || !this.patrol) return
    this.player.walkTo(p.x, p.z + 1.9)
  }

  /** 巡园模式：把园丁直接带到菜园旁 */
  teleportToGarden() {
    if (!this.patrol) return
    this.player.warp(21.5, 23.6)
    this.workerPos.set(21.5, 0, 23.6)
    engine.worker.x = 21.5; engine.worker.z = 23.6
  }

  setSurveillance(canvas, camKey) {
    if (!this.surRenderer) {
      this.surRenderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'low-power' })
      this.surRenderer.toneMapping = THREE.ACESFilmicToneMapping
      this.surRenderer.toneMappingExposure = 1.05
      this.surCamera = new THREE.PerspectiveCamera(52, 16 / 9, 0.1, 600)
    }
    this.surCanvas = canvas
    this.surCamKey = camKey || this.surCamKey
    this._surResize()
    this.surActive = true
  }

  stopSurveillance() {
    this.surActive = false
    if (this.surRenderer) { this.surRenderer.dispose(); this.surRenderer = null }
  }

  setSurCam(id) { if (SUR_CAMS[id]) this.surCamKey = id }

  _surResize() {
    const w = this.surCanvas.clientWidth || 268
    const h = this.surCanvas.clientHeight || 150
    this.surRenderer.setSize(w, h, false)
    this.surCamera.aspect = w / h
    this.surCamera.updateProjectionMatrix()
  }

  setView(name) {
    const v = VIEWS[name]
    if (!v) return
    if (this.patrol) this.setPatrolMode(false)
    this.view = name
    this.tour = false
    this.mgr.controls.autoRotate = false
    this.mgr.flyTo(v.pos, v.target, 1.8)
  }

  setTour(on) {
    if (on && this.patrol) this.setPatrolMode(false)
    this.tour = on
    this.mgr.controls.autoRotate = on
    this.mgr.controls.autoRotateSpeed = 0.6
    if (on) this.mgr.flyTo(VIEWS.overview.pos, VIEWS.overview.target, 1.4)
  }

  start() {
    let last = performance.now()
    const loop = (now) => {
      this._raf = requestAnimationFrame(loop)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      this._update(dt)
      this.mgr.update(dt)
      this.mgr.render()
    }
    this._raf = requestAnimationFrame(loop)
  }

  _update(dt) {
    engine.update(dt)
    const s = engine
    const h = s.time.hour

    const { daylight, night } = this.sky.update(h, s.weather)
    this.sky.updateRain(dt)

    // 曝光随昼夜 + 雨天地面/路面变湿
    this.mgr.renderer.toneMappingExposure = 0.88 + daylight * 0.24
    this._wet = THREE.MathUtils.lerp(this._wet || 0, s.weather === 'rain' ? 1 : 0, Math.min(1, dt * 0.8))
    this.terrain.ground.material.roughness = 1 - this._wet * 0.65
    this.terrain.roadMat.roughness = 0.9 - this._wet * 0.62
    this.terrain.puddles.visible = this._wet > 0.2

    // 温室（大棚视角时展示土壤传感器读数牌）
    this.ghA.update(s.gh, s.env.soil, dt, night, this.view === 'greenhouse' ? s.soilSensor : null)
    this.ghB.update({ shadeDeploy: s.gh.shadeDeploy * 0.8, lightsOn: s.gh.lightsOn, fansOn: false, irrigating: false }, s.env.soil, dt, night)

    // 菜园 / 道具
    this.garden.showTags(this.view === 'garden' && !this.patrol)
    this.garden.setFocusPlot(this.patrol ? (farm.focusPlot || this._nearPlot) : null)
    this.garden.update(s.env.soil, s.garden.sprinklersOn, s.garden.bugsOn, dt)
    if (this.props.anemometer) this.props.anemometer.rotation.y += dt * (s.weather === 'rain' ? 9 : s.weather === 'cloudy' ? 4 : 1.5)

    // 路灯夜间点亮
    for (const lamp of this.terrain.lamps) lamp.material.emissiveIntensity = night * 2.2

    // 园丁：巡园模式由 PlayerControls 驱动；否则自动走向任务目标
    const w = s.worker
    if (this.patrol) {
      this.player.blocked = !!farm.modal
      this.player.update(dt)
      // 设备 / 菜园地块接近检测（每 3 帧）
      if (++this._tick % 3 === 0 && !farm.modal) {
        let plot = null, pd = Infinity
        for (const p of engine.garden.plots) {
          if (!p.claimed) continue
          const dx = Math.max(0, Math.abs(this.workerPos.x - p.x) - 2.0)
          const dz = Math.max(0, Math.abs(this.workerPos.z - p.z) - 1.6)
          const d2 = dx * dx + dz * dz
          if (d2 < 2.2 * 2.2 && d2 < pd) { pd = d2; plot = p.id }
        }
        let best = null, bd = Infinity
        if (!plot) {
          for (const d of DEVICES) {
            const dx = this.workerPos.x - d.pos[0], dz = this.workerPos.z - d.pos[2]
            const d2 = dx * dx + dz * dz
            if (d2 < d.radius * d.radius && d2 < bd) { bd = d2; best = d.id }
          }
        }
        this._setNearPlot(plot)
        this._setNear(best)
      }
    } else if (w.state === 'walk') {
      const dx = w.targetX - this.workerPos.x, dz = w.targetZ - this.workerPos.z
      const dist = Math.hypot(dx, dz)
      if (dist < 0.55) {
        engine.onArrive()
      } else {
        const step = Math.min(dist, dt * 2.4)
        this.workerPos.x += (dx / dist) * step
        this.workerPos.z += (dz / dist) * step
        this.worker.mesh.rotation.y = Math.atan2(dx, dz)
      }
    }
    this.worker.mesh.position.set(this.workerPos.x, 0, this.workerPos.z)
    this._t += dt
    if (this._workAnim > 0) this._workAnim = Math.max(0, this._workAnim - dt)
    const walking = this.patrol ? this.player.moving : w.state === 'walk'
    const working = (!this.patrol && w.state === 'work') || this._workAnim > 0
    const swing = walking ? Math.sin(this._t * 9) * 0.7 : working ? Math.sin(this._t * 7) * 1.1 : Math.sin(this._t * 1.6) * 0.08
    this.worker.arms[0].rotation.x = swing
    this.worker.arms[1].rotation.x = -swing * (working ? 1.4 : 1)
    this.worker.legs.position.y = walking ? Math.abs(Math.sin(this._t * 9)) * 0.05 : 0
    this.worker.mesh.rotation.y += working ? Math.sin(this._t * 2) * 0.01 : 0

    // 监控模拟：约 12fps 从虚拟机位渲染同一场景（巡园模式暂停）
    if (this.surActive && this.surRenderer && !this.patrol) {
      this.surFrames++
      if (this.surFrames % 5 === 0) {
        const c = SUR_CAMS[this.surCamKey] || SUR_CAMS['01']
        this.surCamera.position.set(...c.pos)
        this.surCamera.lookAt(c.look[0], c.look[1], c.look[2])
        this.surRenderer.render(this.scene, this.surCamera)
      }
    }
  }

  dispose() {
    cancelAnimationFrame(this._raf)
    this.player.destroy()
    this.mgr.renderer.dispose()
  }
}
