import { reactive } from 'vue'
import { engine, SPEEDS, SPEED_LABELS } from '../sim/engine.js'

export const farm = reactive({
  snap: engine.getSnapshot(),
  view: 'overview',
  tour: false,
  video: false,
  surCam: '01',
  patrol: false,
  nearId: null,
  nearPlot: null,
  nearRow: null,
  focusPlot: null,
  focusRow: null,
  panelsHidden: false,
  speeds: SPEEDS,
  speedLabels: SPEED_LABELS
})

let scene = null
export function bindScene(s) { scene = s }

export function setView(v) {
  if (farm.patrol) togglePatrol()
  farm.view = v
  scene && scene.setView(v)
}

export function toggleTour() {
  if (farm.patrol) togglePatrol()
  farm.tour = !farm.tour
  scene && scene.setTour(farm.tour)
}

export function togglePatrol() {
  farm.patrol = !farm.patrol
  scene && scene.setPatrolMode(farm.patrol)
  if (!farm.patrol) { farm.nearId = null; farm.modal = null; farm.nearPlot = null; farm.nearRow = null; farm.focusPlot = null; farm.focusRow = null }
}
export function setNear(id) { farm.nearId = id; if (!id) farm.modal = null }
export function openDevice(id) { farm.modal = id }
export function closeDevice() { farm.modal = null }
export function setNearPlot(id) {
  farm.nearPlot = id
  if (id) { farm.nearId = null; farm.modal = null }
}
export function setNearRow(id) {
  farm.nearRow = id
  if (id) { farm.nearId = null; farm.modal = null }
}
export function interactPlot(id, opt) {
  return engine.interactPlot(id, opt)
}
export function advancePlot(id, delta = 0.2) { return engine.advancePlot(id, delta) }
export function dispatchGardenTask(plot, action) { engine.dispatchGardenTask(plot, action) }
/** 巡园模式：让园丁自动走向指定地块（便于快速操作整块菜园） */
export function walkToPlot(id) {
  farm.focusPlot = id
  farm.focusRow = null
  scene && scene.walkToPlot(id)
}
/** 巡园模式：把园丁直接带到菜园中心 */
export function teleportToGarden() {
  farm.focusPlot = 10
  farm.focusRow = null
  scene && scene.teleportToGarden()
}
/** 智慧温室：一键采摘所有成熟行 */
export function harvestAllCrops() { return engine.harvestAllCrops() }
export function harvestRow(rowNo) { return engine.harvestRow(rowNo) }
export function advanceRow(rowNo, delta = 0.2) { return engine.advanceRow(rowNo, delta) }
/** 巡园模式：走向指定温室栽培行（在温室外时直接送园丁到该行旁） */
export function walkToRow(rowNo) {
  farm.focusRow = Number(rowNo)
  farm.focusPlot = null
  scene && scene.walkToRow(rowNo)
}
/** 巡园模式：把园丁带到温室（优先走到有成熟作物的行旁） */
export function teleportToGreenhouse() { scene && scene.teleportToGreenhouse() }

export function toggleVideo() { farm.video = !farm.video }
export function togglePanels() { farm.panelsHidden = !farm.panelsHidden }
export function setSurCam(id) { farm.surCam = id; scene && scene.setSurCam(id) }
export function bindSurveillance(canvas) { scene && scene.setSurveillance(canvas, farm.surCam) }
export function unbindSurveillance() { scene && scene.stopSurveillance() }
export function resetView() { scene && scene.setView(farm.view) }
export function setSpeed(s) { engine.setSpeed(s) }
export function togglePause() { engine.togglePause() }
export function ackAlerts() { engine.ackAlerts() }
export function dispatchWeeding() { engine.dispatchWeeding() }
export function setCropProgress(row, progress) { engine.setCropProgress(row, progress) }
export function ripenAllCrops() { engine.ripenAllCrops() }

/** 手动接管设备：cycle = null(自动) -> true(强制开) -> false(强制关) */
export function cycleManual(key, current) {
  const m = engine.manual[key]
  if (m === null) engine.setManual(key, !current)
  else if (m === true) engine.setManual(key, false)
  else engine.setManual(key, null)
}

let timer = null
export function startPolling() {
  timer = setInterval(() => { farm.snap = engine.getSnapshot() }, 200)
}
export function stopPolling() { clearInterval(timer) }
