import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const clamp01 = (v) => Math.max(0, Math.min(1, v))
const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const rand = (a, b) => a + Math.random() * (b - a)

// 天空穹顶（昼夜渐变 + 日月辉光）、太阳/月亮实体、低多云层、日月灯光照、星空、雨粒子
export class Sky {
  constructor(scene) {
    this.scene = scene

    const skyGeo = new THREE.SphereGeometry(500, 32, 16)
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTop: { value: new THREE.Color('#3f86d6') },
        uBottom: { value: new THREE.Color('#d3e9f5') },
        uSunDir: { value: new THREE.Vector3(0, 1, 0) },
        uSunColor: { value: new THREE.Color('#fff2cc') },
        uMoonDir: { value: new THREE.Vector3(0, -1, 0) },
        uNight: { value: 0 }
      },
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        uniform vec3 uTop; uniform vec3 uBottom; uniform vec3 uSunDir; uniform vec3 uSunColor;
        uniform vec3 uMoonDir; uniform float uNight;
        varying vec3 vDir;
        void main() {
          vec3 dir = normalize(vDir);
          float h = clamp(dir.y, 0.0, 1.0);
          vec3 col = mix(uBottom, uTop, pow(h, 0.55));
          float sd = max(dot(dir, normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sd, 64.0) * 1.35 * (1.0 - uNight * 0.92);
          col += uSunColor * pow(sd, 6.0) * 0.22 * (1.0 - uNight * 0.85);
          float md = max(dot(dir, normalize(uMoonDir)), 0.0);
          col += vec3(0.72, 0.82, 1.0) * pow(md, 120.0) * 1.1 * uNight;
          col += vec3(0.32, 0.42, 0.68) * pow(md, 10.0) * 0.12 * uNight;
          gl_FragColor = vec4(col, 1.0);
        }`
    })
    this.dome = new THREE.Mesh(skyGeo, skyMat)
    scene.add(this.dome)

    // 太阳（可见圆盘 + 光晕）
    this.sunMeshMat = new THREE.MeshBasicMaterial({ color: 0xfff3c4, fog: false, transparent: true, opacity: 1 })
    this.sunGlowMat = new THREE.MeshBasicMaterial({
      color: 0xffd27a, fog: false, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending
    })
    this.sunGroup = new THREE.Group()
    this.sunGroup.add(new THREE.Mesh(new THREE.SphereGeometry(15, 16, 12), this.sunGlowMat))
    this.sunGroup.add(new THREE.Mesh(new THREE.SphereGeometry(6.5, 16, 12), this.sunMeshMat))
    scene.add(this.sunGroup)

    // 月亮（可见圆盘 + 冷色光晕）
    this.moonGlowMat = new THREE.MeshBasicMaterial({
      color: 0x9db8e8, fog: false, transparent: true, opacity: 0.12, depthWrite: false, blending: THREE.AdditiveBlending
    })
    this.moonGroup = new THREE.Group()
    this.moonGroup.add(new THREE.Mesh(new THREE.SphereGeometry(16, 16, 12), this.moonGlowMat))
    this.moonGroup.add(new THREE.Mesh(new THREE.SphereGeometry(7.5, 16, 12), new THREE.MeshBasicMaterial({ color: 0xe6eeff, fog: false })))
    scene.add(this.moonGroup)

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
    for (let i = 0; i < 420; i++) {
      const a = Math.random() * Math.PI * 2, r = 400, y = 50 + Math.random() * 340
      sp.push(Math.cos(a) * r * (0.4 + Math.random() * 0.6), y, Math.sin(a) * r * (0.4 + Math.random() * 0.6))
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3))
    this.stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 1.4, transparent: true, opacity: 0, sizeAttenuation: true, fog: false }))
    scene.add(this.stars)

    // 雨
    const rainGeo = new THREE.BufferGeometry()
    const rp = []
    for (let i = 0; i < 1400; i++) rp.push(rand(-140, 140), rand(0, 60), rand(-140, 140))
    rainGeo.setAttribute('position', new THREE.Float32BufferAttribute(rp, 3))
    this.rain = new THREE.Points(rainGeo, new THREE.PointsMaterial({ color: 0x9fc4dd, size: 0.35, transparent: true, opacity: 0, fog: false }))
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
    this._cNightCloud = new THREE.Color(0x2c3a4e)
    this._hemiSun = new THREE.Color(0xbfd9ea)
    this._hemiGray = new THREE.Color(0x88929c)
    this._hemiNight = new THREE.Color(0x33476b)
    this._hemiGroundDay = new THREE.Color(0x3a5a3a)
    this._hemiGroundNight = new THREE.Color(0x101820)

    this._cDayTop = new THREE.Color('#3f86d6')
    this._cDayBot = new THREE.Color('#d3e9f5')
    this._cDuskTop = new THREE.Color('#3a3f72')
    this._cDuskBot = new THREE.Color('#f0904f')
    this._cNightTop = new THREE.Color('#050a18')
    this._cNightBot = new THREE.Color('#0d1b32')
    this._cOverTop = new THREE.Color('#5b6672')
    this._cOverBot = new THREE.Color('#aeb8bf')
    this._top = new THREE.Color()
    this._bot = new THREE.Color()
  }

  update(hour, weather) {
    // 太阳高度角：06:00 日出，18:00 日落；负值表示太阳在地平线以下
    const ang = ((hour - 6) / 12) * Math.PI
    const el = Math.sin(ang)
    const daylight = smoothstep(-0.12, 0.22, el) // 光照/明暗权重（平滑晨昏）
    const night = 1 - daylight
    const skyNight = 1 - smoothstep(-0.32, 0.02, el) // 天空/星空/月亮权重（黄昏留有余晖）
    const az = -0.6 + ((hour - 6) / 12) * 1.2
    const dir = new THREE.Vector3(
      Math.cos(az * Math.PI) * 0.72,
      Math.max(el, -0.18),
      Math.sin(az * Math.PI) * 0.72
    ).normalize()
    const moonDir = new THREE.Vector3(
      -Math.cos(az * Math.PI) * 0.72,
      Math.max(-el, 0.12),
      -Math.sin(az * Math.PI) * 0.72
    ).normalize()

    const wf = weather === 'rain' ? 0.22 : weather === 'cloudy' ? 0.55 : 1
    // 大太阳：正午晴朗时增强直射光与日晕
    const highSun = weather === 'sunny' ? clamp01((el - 0.55) / 0.35) : 0
    const low = clamp01(1 - el / 0.42) // 低角度暖光
    const dusk = clamp01(1 - Math.abs(el) / 0.34) * (weather === 'rain' ? 0.25 : weather === 'cloudy' ? 0.55 : 1)

    // 日月实体位置
    this.sunGroup.position.copy(dir).multiplyScalar(440)
    this.sunGroup.visible = el > -0.16
    this.sunMeshMat.color.setRGB(1, 0.93 - low * 0.22, 0.74 - low * 0.42)
    this.sunMeshMat.opacity = clamp01((el + 0.16) / 0.2)
    this.sunGlowMat.opacity = 0.14 + highSun * 0.12
    this.moonGroup.position.copy(moonDir).multiplyScalar(420)
    this.moonGroup.visible = skyNight > 0.08
    this.moonGlowMat.opacity = skyNight * 0.16

    // 平行光：太阳 / 月亮
    this.sun.position.copy(dir).multiplyScalar(140)
    this.sun.target.position.set(0, 0, 0)
    this.sun.intensity = daylight * (2.7 + highSun * 1.15) * wf
    this.sun.color.setRGB(1, 1 - low * 0.34, 1 - low * 0.62)
    this.moon.position.copy(moonDir).multiplyScalar(130)
    this.moon.intensity = night * (weather === 'rain' ? 0.3 : 0.58)
    this.hemi.intensity = 0.08 + daylight * (0.58 + highSun * 0.14) * wf
    this.hemi.color.copy(this._hemiSun).lerp(this._hemiGray, weather === 'sunny' ? 0 : 0.7).lerp(this._hemiNight, night * 0.85)
    this.hemi.groundColor.copy(this._hemiGroundDay).lerp(this._hemiGroundNight, night)
    this.ambient.intensity = 0.07 + daylight * 0.12

    // 天空颜色：昼 → 晨昏 → 夜（按权重连续过渡）
    const overK = weather === 'rain' ? 0.9 : weather === 'cloudy' ? 0.62 : 0
    const topC = this._top.copy(this._cDayTop).lerp(this._cOverTop, overK)
    const botC = this._bot.copy(this._cDayBot).lerp(this._cOverBot, overK)
    topC.lerp(this._cDuskTop, dusk * 0.8)
    botC.lerp(this._cDuskBot, dusk * 0.9)
    topC.lerp(this._cNightTop, skyNight)
    botC.lerp(this._cNightBot, skyNight)

    const u = this.dome.material.uniforms
    u.uTop.value.copy(topC)
    u.uBottom.value.copy(botC)
    u.uSunDir.value.copy(dir)
    u.uSunColor.value.setRGB(1, 0.86 - low * 0.28, 0.58 - low * 0.3).multiplyScalar(1 + highSun * 0.55)
    u.uMoonDir.value.copy(moonDir)
    u.uNight.value = skyNight

    this.stars.material.opacity = Math.pow(skyNight, 1.6) * 0.95
    this.rain.material.opacity = weather === 'rain' ? 0.6 : 0

    // 天气：雾浓度 / 云色 / 半球光色温
    this.scene.fog.density = weather === 'rain' ? 0.0075 : weather === 'cloudy' ? 0.0045 : 0.0032
    this.cloudMat.color.copy(this._cClear).lerp(this._cOver, overK).lerp(this._cNightCloud, skyNight * 0.8)
    this.cloudMat.opacity = overK > 0 ? 0.92 : 0.68
    this.scene.fog.color.copy(botC)
    return { daylight, night, el }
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
