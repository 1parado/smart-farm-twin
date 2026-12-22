import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js'

// 渲染器 / 相机 / 控制器 / 自适应 / 视角切换
export class SceneManager {
  constructor(container) {
    this.container = container
    this.scene = new THREE.Scene()

    this.camera = new THREE.PerspectiveCamera(55, container.clientWidth / container.clientHeight, 0.1, 1200)
    this.camera.position.set(78, 58, 92)

    this.renderer = new THREE.WebGLRenderer({ antialias: true })
    this.renderer.setSize(container.clientWidth, container.clientHeight)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.05
    container.appendChild(this.renderer.domElement)

    this.labelRenderer = new CSS2DRenderer()
    this.labelRenderer.setSize(container.clientWidth, container.clientHeight)
    Object.assign(this.labelRenderer.domElement.style, { position: 'absolute', top: '0', left: '0', pointerEvents: 'none' })
    container.appendChild(this.labelRenderer.domElement)

    this.controls = new OrbitControls(this.camera, this.renderer.domElement)
    this.controls.enableDamping = true
    this.controls.dampingFactor = 0.08
    this.controls.maxPolarAngle = Math.PI * 0.49
    this.controls.minDistance = 4
    this.controls.maxDistance = 220
    this.controls.target.set(0, 2, 0)

    this._fly = null
    this.controls.addEventListener('start', () => { this._fly = null })

    window.addEventListener('resize', () => this._resize())
  }

  _resize() {
    const w = this.container.clientWidth, h = this.container.clientHeight
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(w, h)
    this.labelRenderer.setSize(w, h)
  }

  flyTo(pos, target, duration = 1.6, onDone = null) {
    this._fly = {
      t: 0, duration, onDone,
      fromPos: this.camera.position.clone(), toPos: new THREE.Vector3(...pos),
      fromTarget: this.controls.target.clone(), toTarget: new THREE.Vector3(...target)
    }
  }

  update(dt) {
    if (this._fly) {
      const f = this._fly
      f.t = Math.min(1, f.t + dt / f.duration)
      const e = f.t < 0.5 ? 2 * f.t * f.t : 1 - (-2 * f.t + 2) ** 2 / 2
      this.camera.position.lerpVectors(f.fromPos, f.toPos, e)
      this.controls.target.lerpVectors(f.fromTarget, f.toTarget, e)
      if (f.t >= 1) { this._fly = null; f.onDone && f.onDone() }
    }
    if (this.controls.enabled) this.controls.update()
  }

  render() {
    this.renderer.render(this.scene, this.camera)
    this.labelRenderer.render(this.scene, this.camera)
  }
}
