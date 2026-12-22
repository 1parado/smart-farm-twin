import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// 天空穹顶（着色器渐变 + 太阳光晕）、低多云层、日月灯光照、星空、雨粒子
export class Sky {
  constructor(scene) {
    this.scene = scene

    const skyGeo = new THREE.SphereGeometry(500, 32, 16)
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTop: { value: new THREE.Color('#4a8fd4') },
        uBottom: { value: new THREE.Color('#cfe3ee') },
        uSunDir: { value: new THREE.Vector3(0, 1, 0) },
        uSunColor: { value: new THREE.Color('#fff2cc') }
      },
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        uniform vec3 uTop; uniform vec3 uBottom; uniform vec3 uSunDir; uniform vec3 uSunColor;
        varying vec3 vDir;
        void main() {
          float h = clamp(vDir.y, 0.0, 1.0);
          vec3 col = mix(uBottom, uTop, pow(h, 0.55));
          float sun = pow(max(dot(normalize(vDir), normalize(uSunDir)), 0.0), 24.0);
          col += uSunColor * sun * 0.9;
          float glow = pow(max(dot(normalize(vDir), normalize(uSunDir)), 0.0), 4.0);
          col += uSunColor * glow * 0.12;
          gl_FragColor = vec4(col, 1.0);
        }`
    })
    this.dome = new THREE.Mesh(skyGeo, skyMat)
    scene.add(this.dome)

    this.sun = new THREE.DirectionalLight(0xffffff, 3)
    this.sun.castShadow = true
    this.sun.shadow.mapSize.set(2048, 2048)
    const c = this.sun.shadow.camera
    c.left = -90; c.right = 90; c.top = 90; c.bottom = -90; c.near = 10; c.far = 300
    this.sun.shadow.bias = -0.0006
    scene.add(this.sun)
    scene.add(this.sun.target)

    this.moon = new THREE.DirectionalLight(0x8fb4d9, 0)
    this.moon.position.set(-60, 80, -40)
    scene.add(this.moon)

    this.hemi = new THREE.HemisphereLight(0xbfd9ea, 0x3a5a3a, 0.6)
    scene.add(this.hemi)

    this.ambient = new THREE.AmbientLight(0xffffff, 0.18)
    scene.add(this.ambient)

    // 星星
    const starGeo = new THREE.BufferGeometry()
    const sp = []
    for (let i = 0; i < 400; i++) {
      const a = Math.random() * Math.PI * 2, r = 400, y = 60 + Math.random() * 330
      sp.push(Math.cos(a) * r * (0.4 + Math.random() * 0.6), y, Math.sin(a) * r * (0.4 + Math.random() * 0.6))
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3))
    this.stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 1.4, transparent: true, opacity: 0, sizeAttenuation: true }))
    scene.add(this.stars)

    // 雨
    const rainGeo = new THREE.BufferGeometry()
    const rp = []
    for (let i = 0; i < 1400; i++) rp.push(rand(-140, 140), rand(0, 60), rand(-140, 140))
    rainGeo.setAttribute('position', new THREE.Float32BufferAttribute(rp, 3))
    this.rain = new THREE.Points(rainGeo, new THREE.PointsMaterial({ color: 0x9fc4dd, size: 0.35, transparent: true, opacity: 0 }))
    scene.add(this.rain)

    scene.fog = new THREE.FogExp2(0xcfe3ee, 0.0032)

    // 低多云层（9 朵合并块云，随风缓慢东移）
    this.cloudMat = new THREE.MeshStandardMaterial({ color: 0xf4f7fa, roughness: 1, transparent: true, opacity: 0.72, flatShading: true, fog: false })
    this.clouds = []
    for (let i = 0; i < 9; i++) {
      const parts = []
      const n = 3 + (i % 3)
      for (let j = 0; j < n; j++) {
        const bg = new THREE.IcosahedronGeometry(rand(6, 10), 1)
        bg.scale(1, rand(0.38, 0.6), rand(0.7, 1))
        bg.translate(rand(-14, 14), rand(-2, 3), rand(-7, 7))
        parts.push(bg)
      }
      const mesh = new THREE.Mesh(mergeGeometries(parts), this.cloudMat)
      parts.forEach((p) => p.dispose())
      const a = (i / 9) * Math.PI * 2 + rand(0, 0.5)
      const R = rand(140, 250)
      mesh.position.set(Math.cos(a) * R, rand(58, 95), Math.sin(a) * R)
      mesh.userData.vx = rand(0.8, 2.4)
      scene.add(mesh)
      this.clouds.push(mesh)
    }
    this._cClear = new THREE.Color(0xf4f7fa)
    this._cOver = new THREE.Color(0x8b96a1)
    this._hemiSun = new THREE.Color(0xbfd9ea)
    this._hemiGray = new THREE.Color(0x88929c)

    this._cDayTop = new THREE.Color('#4a8fd4')
    this._cDayBot = new THREE.Color('#cfe3ee')
    this._cDuskTop = new THREE.Color('#2b3a66')
    this._cDuskBot = new THREE.Color('#f0a860')
    this._cNightTop = new THREE.Color('#050a18')
    this._cNightBot = new THREE.Color('#101c30')
    this._cOverTop = new THREE.Color('#5b6672')
    this._cOverBot = new THREE.Color('#aeb8bf')
    this._tmp = new THREE.Color()
  }

  update(hour, weather) {
    const t = (hour - 6) / 12 // 0 日出 → 1 日落
    const el = Math.sin(Math.PI * clamp01(t)) // 太阳高度 0..1
    const daylight = clamp01(el * 2.2)
    const az = -0.6 + t * 1.2
    const dir = new THREE.Vector3(Math.cos(az * Math.PI) * 0.7, Math.max(el, 0.02), Math.sin(az * Math.PI) * 0.7).normalize()

    this.sun.position.copy(dir).multiplyScalar(140)
    this.sun.target.position.set(0, 0, 0)

    const wf = weather === 'rain' ? 0.25 : weather === 'cloudy' ? 0.55 : 1
    this.sun.intensity = daylight * 3.2 * wf
    const low = 1 - clamp01(el * 3)
    this.sun.color.setRGB(1, 1 - low * 0.35, 1 - low * 0.65)
    this.moon.intensity = (1 - daylight) * 0.35
    this.hemi.intensity = 0.12 + daylight * 0.55 * wf
    this.ambient.intensity = 0.1 + (1 - daylight) * 0.06

    // 天空颜色：夜 → 黄昏 → 昼
    const u = this.dome.material.uniforms
    const night = clamp01(1 - daylight * 1.6)
    const dusk = clamp01(low) * (1 - night)
    if (weather === 'rain' || weather === 'cloudy') {
      u.uTop.value.copy(this._cOverTop)
      u.uBottom.value.copy(this._cOverBot)
    } else {
      u.uTop.value.copy(this._cDayTop).lerp(this._cNightTop, night).lerp(this._cDuskTop, dusk * 0.7)
      u.uBottom.value.copy(this._cDayBot).lerp(this._cNightBot, night).lerp(this._cDuskBot, dusk * 0.8)
    }
    u.uSunDir.value.copy(dir)
    u.uSunColor.value.setRGB(1, 0.85 - low * 0.3, 0.6 - low * 0.3)

    this.stars.material.opacity = night * 0.9
    this.rain.material.opacity = weather === 'rain' ? 0.55 : 0

    // 天气：雾浓度 / 云色 / 半球光色温
    const overK = weather === 'rain' ? 0.85 : weather === 'cloudy' ? 0.6 : 0
    this.scene.fog.density = weather === 'rain' ? 0.0065 : weather === 'cloudy' ? 0.0045 : 0.0032
    this.cloudMat.color.copy(this._cClear).lerp(this._cOver, overK)
    this.cloudMat.opacity = overK > 0 ? 0.92 : 0.72
    this.hemi.color.copy(this._hemiSun).lerp(this._hemiGray, overK)

    const fogC = this._tmp.copy(u.uBottom.value)
    scene_fog(this.scene, fogC)
    return { daylight, night }
  }

  updateRain(dt) {
    for (const c of this.clouds) {
      c.position.x += c.userData.vx * dt
      if (c.position.x > 290) c.position.x = -290
    }
    if (this.rain.material.opacity <= 0) return
    const pos = this.rain.geometry.attributes.position
    for (let i = 0; i < pos.count; i++) {
      let y = pos.getY(i) - dt * 28
      if (y < 0) y = 60
      pos.setY(i, y)
    }
    pos.needsUpdate = true
  }
}

function scene_fog(scene, color) { scene.fog.color.copy(color) }
function clamp01(v) { return Math.max(0, Math.min(1, v)) }
function rand(a, b) { return a + Math.random() * (b - a) }
