import * as THREE from 'three'
import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js'

// 植物工厂：白色厂房 + 紫色 LED 层架 + 屋顶机组；旁邻访客中心（弧形屋顶）
export function buildPlantFactory(scene, { cx, cz }) {
  const g = new THREE.Group()
  g.position.set(cx, 0, cz)
  scene.add(g)

  const white = new THREE.MeshStandardMaterial({ color: 0xeef1f3, roughness: 0.6 })
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x9fc0d8, transparent: true, opacity: 0.45, roughness: 0.15, metalness: 0.2 })
  const dark = new THREE.MeshStandardMaterial({ color: 0x2b3138, roughness: 0.6 })

  const body = new THREE.Mesh(new THREE.BoxGeometry(26, 12, 13), white)
  body.position.y = 6; body.castShadow = true; body.receiveShadow = true
  g.add(body)

  // 立面竖向格栅
  for (let x = -12; x <= 12; x += 1.5) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 11, 0.3), white)
    fin.position.set(x, 6, 6.7)
    g.add(fin)
  }

  // 观察窗：透出紫色 LED 层架
  const shelfMat = new THREE.MeshStandardMaterial({ color: 0x1a1030, emissive: 0xb04be3, emissiveIntensity: 1.4 })
  const winMat = glass
  const win = new THREE.Mesh(new THREE.PlaneGeometry(16, 7), winMat)
  win.position.set(3, 6.2, 6.72)
  g.add(win)
  const shelves = []
  for (let i = 0; i < 4; i++) {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(15, 0.12, 4), shelfMat.clone())
    shelf.position.set(3, 3.4 + i * 1.9, 4.5)
    g.add(shelf)
    shelves.push(shelf.material)
    // 架上绿叶
    const greens = new THREE.Mesh(new THREE.BoxGeometry(14.6, 0.5, 1.6), new THREE.MeshStandardMaterial({ color: 0x2f7d33, roughness: 0.9 }))
    greens.position.set(3, 3.8 + i * 1.9, 4.5)
    g.add(greens)
  }

  // 屋顶机组
  const roofFans = []
  for (const [rx, rz] of [[-8, 2], [-4, 2], [0, 2], [-6, -2], [-2, -2]]) {
    const unit = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.2, 1.8), new THREE.MeshStandardMaterial({ color: 0xcfd6db, roughness: 0.5, metalness: 0.4 }))
    unit.position.set(rx, 12.6, rz); unit.castShadow = true
    g.add(unit)
    // 机组顶排风扇（三叶）
    const fan = new THREE.Group()
    const bladeMat = new THREE.MeshStandardMaterial({ color: 0x8a949e, roughness: 0.5, metalness: 0.5 })
    for (let b = 0; b < 3; b++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, 0.16), bladeMat)
      blade.rotation.y = (b * Math.PI * 2) / 3
      fan.add(blade)
    }
    fan.position.set(rx, 13.28, rz)
    g.add(fan)
    roofFans.push(fan)
  }

  // 营养液泵组（入口侧）：机柜 + 管道 + 状态指示灯
  const skid = new THREE.Group()
  skid.position.set(-15.5, 0, 6)
  g.add(skid)
  const cabinet = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.8, 1.1), new THREE.MeshStandardMaterial({ color: 0xdfe5e9, roughness: 0.5, metalness: 0.3 }))
  cabinet.position.y = 0.9; cabinet.castShadow = true
  skid.add(cabinet)
  const pipeMat = new THREE.MeshStandardMaterial({ color: 0x54a5e6, roughness: 0.4, metalness: 0.4 })
  const pipeH = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 4.5, 6), pipeMat)
  pipeH.rotation.z = Math.PI / 2
  pipeH.position.set(2.4, 0.5, 0.4)
  skid.add(pipeH)
  const pipeV = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.2, 6), pipeMat)
  pipeV.position.set(4.5, 1.6, 0.4)
  skid.add(pipeV)
  const pumpLed = new THREE.MeshStandardMaterial({ color: 0x113322, emissive: 0x4be3b4, emissiveIntensity: 0 })
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), pumpLed)
  led.position.set(0, 1.55, 0.6)
  skid.add(led)

  // 入口雨棚
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(6, 0.25, 3), white)
  canopy.position.set(-10, 3.4, 7.6)
  g.add(canopy)
  for (const px of [-12.5, -7.5]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 3.4, 8), dark)
    col.position.set(px, 1.7, 8.8)
    g.add(col)
  }

  // 访客中心（弧形屋顶玻璃厅）
  const hall = new THREE.Group()
  hall.position.set(-2, 0, 26)
  g.add(hall)
  const hallBody = new THREE.Mesh(new THREE.BoxGeometry(20, 5.4, 11), glass)
  hallBody.position.y = 2.7
  hall.add(hallBody)
  const roofCurve = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 6.4, 20.4, 24, 1, false, 0, Math.PI), white)
  roofCurve.rotation.z = Math.PI / 2
  roofCurve.rotation.y = Math.PI / 2
  roofCurve.scale.set(1, 1, 0.55)
  roofCurve.position.y = 5.4
  roofCurve.castShadow = true
  hall.add(roofCurve)
  const hallFloor = new THREE.Mesh(new THREE.BoxGeometry(21, 0.3, 12), new THREE.MeshStandardMaterial({ color: 0xd8dde1, roughness: 0.8 }))
  hallFloor.position.y = 0.15
  hall.add(hallFloor)
  const hallLight = new THREE.MeshStandardMaterial({ color: 0xfff2d0, emissive: 0xffe2a8, emissiveIntensity: 0 })
  const glow = new THREE.Mesh(new THREE.BoxGeometry(19.4, 4.6, 0.1), hallLight)
  glow.position.set(0, 2.7, 5.6)
  hall.add(glow)

  const el = document.createElement('div')
  el.className = 'scene-label'
  const dot = document.createElement('span')
  dot.className = 'dot'
  el.appendChild(dot)
  el.appendChild(document.createTextNode('植物工厂'))
  const obj = new CSS2DObject(el)
  obj.position.set(0, 15.5, 0)
  g.add(obj)

  return {
    update(night, f) {
      const pulse = 1.2 + Math.sin(performance.now() / 900) * 0.25
      const lightF = f && f.lightsOn ? 1 : 0.04
      for (const m of shelves) m.emissiveIntensity = pulse * (0.7 + night * 0.6) * lightF
      if (f && f.fansOn) for (const fan of roofFans) fan.rotation.y += 0.5
      pumpLed.emissiveIntensity = f && f.nutrientOn ? 2.2 + Math.sin(performance.now() / 300) * 0.8 : 0.05
      hallLight.emissiveIntensity = night * 1.6
    }
  }
}
