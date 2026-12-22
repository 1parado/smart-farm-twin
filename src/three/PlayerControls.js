// 巡园模式：WASD 移动 + 按住左键拖拽转视角的第三人称跟随相机
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

// 场景实体墙体（薄 AABB，中心线 ± 半厚）；温室 A 南墙留门洞（x -26.4 ~ -23.6）
function wall(x0, x1, z0, z1) { return { x0: x0 - 0.3, x1: x1 + 0.3, z0: z0 - 0.3, z1: z1 + 0.3 } }
const WALLS = [
  // 温室 A（x -40.4~-9.6，z -8.4~8.4），南墙分两段留门
  wall(-40.4, -9.6, -8.4, -8.4),
  wall(-40.4, -26.4, 8.4, 8.4),
  wall(-23.6, -9.6, 8.4, 8.4),
  wall(-40.4, -40.4, -8.4, 8.4),
  wall(-9.6, -9.6, -8.4, 8.4),
  // 温室 B（x -38~-12，z -32~-20）
  wall(-38, -12, -32, -32), wall(-38, -12, -20, -20),
  wall(-38, -38, -32, -20), wall(-12, -12, -32, -20),
  // 植物工厂（x 35~61，z -24.5~-11.5）
  wall(35, 61, -24.5, -24.5), wall(35, 61, -11.5, -11.5),
  wall(35, 35, -24.5, -11.5), wall(61, 61, -24.5, -11.5)
]

export class PlayerControls {
  constructor({ mgr, workerMesh, workerPos, dom, onInteract, onEscape }) {
    this.mgr = mgr
    this.workerMesh = workerMesh
    this.pos = workerPos
    this.onInteract = onInteract
    this.onEscape = onEscape
    this._dom = dom

    this.active = false
    this.blocked = false
    this.moving = false
    this.yaw = 0
    this.pitch = 0.42
    this.dist = 6.5
    this.keys = new Set()
    this._dragging = false
    this._camInit = false

    this._down = (e) => {
      if (!this.active) return
      if (e.isComposing) return
      this.keys.add(e.code)
      if (e.code === 'KeyE' && !this.blocked) this.onInteract()
      if (e.code === 'Escape') this.onEscape()
      if (e.code.startsWith('Arrow')) e.preventDefault()
    }
    this._up = (e) => this.keys.delete(e.code)
    this._blur = () => this.keys.clear()
    this._mdown = (e) => { if (this.active && e.button === 0) this._dragging = true }
    this._mup = () => { this._dragging = false }
    this._mmove = (e) => {
      if (!this.active || !this._dragging) return
      this.yaw -= e.movementX * 0.005
      this.pitch = clamp(this.pitch + e.movementY * 0.004, 0.15, 0.9)
    }
    window.addEventListener('keydown', this._down)
    window.addEventListener('keyup', this._up)
    window.addEventListener('blur', this._blur)
    dom.addEventListener('mousedown', this._mdown)
    window.addEventListener('mouseup', this._mup)
    window.addEventListener('mousemove', this._mmove)
  }

  // 进入巡园：从当前相机方位初始化跟随角
  begin() {
    const dx = this.pos.x - this.mgr.camera.position.x
    const dz = this.pos.z - this.mgr.camera.position.z
    this.yaw = Math.atan2(dx, dz)
    this._camInit = false
    this.active = true
  }

  update(dt) {
    if (!this.active) return
    const cam = this.mgr.camera
    const target = this.mgr.controls.target

    let mx = 0, mz = 0
    if (!this.blocked) {
      if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) mz += 1
      if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) mz -= 1
      if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) mx -= 1
      if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) mx += 1
    }
    const run = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight')
    const speed = (run ? 6.2 : 2.4)
    this.moving = (mx !== 0 || mz !== 0) && !this.blocked

    if (this.moving) {
      const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw) // 前方
      const rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw) // 右方
      const len = Math.hypot(mx, mz)
      const dirX = (fx * mz + rx * mx) / len
      const dirZ = (fz * mz + rz * mx) / len
      this.pos.x = clamp(this.pos.x + dirX * speed * dt, -150, 150)
      this.pos.z = clamp(this.pos.z + dirZ * speed * dt, -150, 150)
      this._collide(0.5)
      this.workerMesh.rotation.y = Math.atan2(dirX, dirZ)
    }

    // 第三人称跟随相机（阻尼平滑）
    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch)
    const dx = Math.sin(this.yaw) * cp, dz = Math.cos(this.yaw) * cp, dy = sp
    const tx = this.pos.x, ty = 1.45, tz = this.pos.z
    const desired = [tx - dx * this.dist, Math.max(0.8, ty + dy * this.dist), tz - dz * this.dist]
    if (!this._camInit) {
      cam.position.set(...desired)
      target.set(tx, ty, tz)
      this._camInit = true
    } else {
      const k = 1 - Math.exp(-dt * 10)
      cam.position.x += (desired[0] - cam.position.x) * k
      cam.position.y += (desired[1] - cam.position.y) * k
      cam.position.z += (desired[2] - cam.position.z) * k
      target.x += (tx - target.x) * k
      target.y += (ty - target.y) * k
      target.z += (tz - target.z) * k
    }
    cam.lookAt(tx, ty, tz)
  }

  _collide(r) {
    const p = this.pos
    for (const w of WALLS) {
      const cx = clamp(p.x, w.x0, w.x1)
      const cz = clamp(p.z, w.z0, w.z1)
      const dx = p.x - cx, dz = p.z - cz
      const d2 = dx * dx + dz * dz
      if (d2 < r * r) {
        if (d2 > 1e-6) {
          const d = Math.sqrt(d2)
          p.x = cx + (dx / d) * r
          p.z = cz + (dz / d) * r
        } else {
          const l = p.x - w.x0, rr = w.x1 - p.x, b = p.z - w.z0, t = w.z1 - p.z
          const m = Math.min(l, rr, b, t)
          if (m === l) p.x = w.x0 - r
          else if (m === rr) p.x = w.x1 + r
          else if (m === b) p.z = w.z0 - r
          else p.z = w.z1 + r
        }
      }
    }
  }

  destroy() {
    window.removeEventListener('keydown', this._down)
    window.removeEventListener('keyup', this._up)
    window.removeEventListener('blur', this._blur)
    window.removeEventListener('mouseup', this._mup)
    window.removeEventListener('mousemove', this._mmove)
    this._dom.removeEventListener('mousedown', this._mdown)
  }
}
