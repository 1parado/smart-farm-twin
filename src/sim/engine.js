// 仿真引擎：环境模拟 + 自动化规则 + 作物生长 + 园丁任务
// 纯 JS，不依赖 Vue / Three；UI 与 3D 场景都从这里读取状态
import { TimeSystem } from './TimeSystem.js'
import { Crop, STAGES, CROPS, CROP_TYPES } from './Crop.js'

export const SPEEDS = [1, 60, 600, 3600]
export const SPEED_LABELS = { 1: '1x', 60: '60x', 600: '600x', 3600: '3600x' }

// —— 自动化阈值（大屏上会展示，体现“智能化逻辑”）——
export const RULES = {
  shade: { openHour: 6.5, closeHour: 18.5, luxOverride: 55000 }, // 遮阳板：06:30 打开采光 / 18:30 关闭保温 / 强光遮阳
  vent: { openTemp: 26, closeTemp: 22, openHum: 82, closeHum: 68, maxLux: 58000, maxRain: 0 }, // 天窗：高温 / 高湿 / 强光排热除湿，降雨或低温关闭
  light: { onLux: 10000, offLux: 16000, from: 5, to: 23 },       // 补光灯：光照不足且处于光周期时开启
  water: { soilLow: 45, soilHigh: 72, schedule: [6, 18] },       // 浇水：土壤湿度低于阈值触发 + 每日定时灌溉
  fan: { onTemp: 30, offTemp: 27 },                              // 风机：棚内超温通风
  weed: { alertCount: 6, perPlotMax: 5 },                        // 杂草：累计达到阈值派园丁除草
  garden: { soilLow: 45, soilHigh: 68, schedule: [6, 18] },      // 菜园喷灌：阈值触发 + 每日定时
  bug: { from: 18.5, to: 5.5 },                                   // 灭虫灯：夜间自动开启（物理灭虫）
  plot: { dry: 30, wet: 86 }                                     // 菜园单块土壤含水量
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const lerp = (a, b, t) => a + (b - a) * t
const rand = (a, b) => a + Math.random() * (b - a)

class GreenhouseRow {
  constructor(i, x, z, progress, type) {
    this.i = i; this.x = x; this.z = z
    this.type = type
    this.crop = new Crop(0, progress, type)
    this.harvests = 0
  }
}

/** 共享菜园地块：空地 → 埋种子 → 发芽生长 → 成熟 → 采摘，另有独立杂草与含水量 */
class Plot {
  constructor(id, x, z, claimed) {
    this.id = id; this.x = x; this.z = z; this.claimed = claimed
    this.crop = null            // 未播种时为 null（空地）
    this.moisture = rand(48, 62) // 单块土壤含水量 0..100
    this.wateredAt = -100        // 上次浇水时刻（仿真小时）
    this.weeds = []              // 每株杂草 { id, x, z, size, kind }
    this.harvests = 0
    this.tag = null
    this.fx = { id: 0, type: null, text: '' } // 最近一次农事动作（驱动 3D 反馈）
  }

  get planted() { return !!this.crop }
  get ripe() { return !!(this.crop && this.crop.ripe) }
  get status() {
    if (!this.claimed) return 'free'
    if (!this.crop) return 'empty'
    if (this.crop.ripe) return 'ripe'
    return 'growing'
  }
}

const INSPECT_POINTS = [
  { key: 'station', name: '气象站', x: 4, z: 20 },
  { key: 'fert', name: '水肥一体机', x: -10, z: 10 },
  { key: 'panel', name: '温室控制箱', x: -12, z: 7.5 }
]

// 常态巡逻环线：大门 → 气象站 → 温室门 → 水肥机 → 菜园 → 路口
const PATROL_ROUTE = [
  { x: -2, z: 33 },
  { x: 4, z: 20 },
  { x: -25, z: 9.5 },
  { x: -10, z: 11 },
  { x: 22, z: 21 },
  { x: 8, z: 30 }
]

export const engine = {
  time: new TimeSystem(),
  speedOptions: SPEEDS,

  weather: 'sunny',
  weatherTimer: 14,
  simHoursTotal: 0,
  lastDayKey: '',
  lastHourBucket: 0,
  weedAcc: 0,
  weedSeq: 1,
  inspectIdx: 0,
  nextInspectAt: 4,
  warnedWeeds: false,

  env: { temp: 24, humidity: 66, lux: 8000, co2: 420, soil: 58 },
  gh: {
    temp: 26, humidity: 72, shadeDeploy: 0, shadeMode: 'open',
    ventOpen: 0, ventMode: 'closed', ventReason: '保温关闭',
    lightsOn: false, fansOn: false, irrigating: false, rows: []
  },
  garden: { sprinklersOn: false, bugsOn: true, plots: [] },
  // 温室内土壤传感器 S-01：土温 / 含水 / EC / pH / 电量
  soilSensor: { temp: 22.6, moisture: 58, ec: 1.8, ph: 6.4, battery: 96 },

  manual: { shade: null, vent: null, lights: null, fans: null, spray: null, gardenSpray: null, bugs: null },

  worker: {
    x: -12, z: 10, state: 'idle', // idle | walk | work | free
    targetX: 0, targetZ: 0, task: null, workT: 0, arrived: false, patrolIdx: 0
  },
  forceWeed: false,
  gardenQueue: [],

  stats: { todayYield: 2008, totalYield: 42680, onlineRate: 98, alerts: 2, power: 3428, water: 156 },
  series: { power24: [], water24: [], yield7: [1780, 1920, 1856, 2010, 1988, 2104, 2008] },
  events: [],

  init() {
    // 温室 6 行、三种作物错行混种（生菜 3.5d / 黄瓜 5d / 番茄 7d），错峰生长便于观察完整周期
    const prog = [0.12, 0.34, 0.55, 0.72, 0.93, 0.02]
    for (let i = 0; i < 6; i++) {
      this.gh.rows.push(new GreenhouseRow(i + 1, -37 + i * 4.6, 0, prog[i], CROP_TYPES[i % 3]))
    }
    // 共享菜园 16 块（4x4），12 已认领 / 4 待认领；初始留出空地供玩家埋种子
    const preset = [
      { type: 'lettuce', g: 0.72 }, { type: 'tomato', g: 0.34 }, { type: null }, { type: 'cucumber', g: 0.88 },
      { type: 'tomato', g: 0.96 }, { type: null }, { type: 'lettuce', g: 0.42 }, { type: 'cucumber', g: 0.2 },
      { type: null }, { type: 'cucumber', g: 0.62 }, { type: 'tomato', g: 0.12 }, { type: 'lettuce', g: 0.9 },
      { type: null }, { type: null }, { type: null }, { type: null }
    ]
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const id = r * 4 + c + 1
        const p = new Plot(id, 14 + c * 5, 12 + r * 4.6, id <= 12)
        const pre = preset[id - 1]
        if (p.claimed && pre.type) {
          p.crop = new Crop(0, pre.g, pre.type)
          if (pre.g >= 1) p.crop.addHour(0, 1)
        }
        this.garden.plots.push(p)
      }
    }
    // 初始杂草（可视化实体）
    for (const id of [2, 5, 7, 10]) this._addWeed(this.garden.plots[id - 1])
    for (let i = 0; i < 24; i++) {
      this.series.power24.push(Math.round(120 + 90 * Math.sin((i - 6) / 24 * Math.PI * 2) + rand(-12, 12)))
      this.series.water24.push(Math.round(5 + 4 * Math.max(0, Math.sin((i - 8) / 24 * Math.PI * 2)) + rand(-1, 1)))
    }
    this.lastDayKey = this.time.dayKey
    this.pushEvent('数字孪生系统已连接，195 台设备在线', 'ok')
    this.pushEvent('温室土壤传感器 S-01 上线：回传土温 / 含水 / EC / pH', 'ok')
    this.pushEvent('自动化策略已加载：天窗 / 遮阳 / 补光 / 浇水 / 通风 / 菜园农事', 'info')
  },

  pushEvent(text, level = 'info') {
    this.events.unshift({ t: `${this.time.clock} ${this.time.dayStr.slice(5)}`, text, level })
    if (this.events.length > 80) this.events.pop()
    if (level === 'warn') this.stats.alerts++
  },

  ackAlerts() { this.stats.alerts = 0 },

  setSpeed(s) {
    this.time.speed = s
    this.pushEvent(`时间倍率切换为 ${SPEED_LABELS[s]}（1 秒 ≈ ${s === 1 ? '1 秒' : s >= 3600 ? '1 小时' : s >= 600 ? '10 分钟' : '1 分钟'}）`, 'info')
  },

  togglePause() {
    this.time.paused = !this.time.paused
    this.pushEvent(this.time.paused ? '时间已暂停' : '时间继续流动', 'info')
  },

  setManual(key, val) { this.manual[key] = val },

  /** 调试/演示：设置指定温室行的生长进度 0..1，立即反映到 3D 场景与面板 */
  setCropProgress(rowNo, progress) {
    const row = this.gh.rows.find((r) => r.i === Number(rowNo))
    if (!row) return false
    const g = clamp(Number(progress) || 0, 0, 1)
    row.crop.reset(g)
    if (g >= 1) row.crop.addHour(0, 1)
    const name = CROPS[row.type].name
    this.pushEvent(row.crop.ripe
      ? `手动干预：第 ${rowNo} 行${name}已一键成熟，等待采收`
      : `手动干预：第 ${rowNo} 行${name}生长进度设为 ${Math.round(g * 100)}%`, 'info')
    return true
  },

  /** 调试/演示：一键让全部温室行成熟 */
  ripenAllCrops() {
    for (const row of this.gh.rows) {
      row.crop.reset(1)
      row.crop.addHour(0, 1)
    }
    this.pushEvent(`手动干预：${this.gh.rows.length} 行温室作物全部成熟`, 'info')
    return this.gh.rows.length
  },

  // —— 智慧温室：成熟后采摘（换茬补苗） ——

  /** 内部：采收单行（不校验成熟度之外的状态、不写事件），返回 { kg, name, nextName } */
  _harvestRow(row) {
    const type = row.type
    const name = CROPS[type].name
    const [lo, hi] = CROPS[type].yieldKg
    const kg = Math.round(rand(lo, hi))
    this.stats.todayYield += kg
    this.stats.totalYield += kg
    row.harvests = (row.harvests || 0) + 1
    // 换茬轮作：番茄 → 黄瓜 → 生菜 → 番茄，新一茬从破土开始
    const nextType = CROP_TYPES[(CROP_TYPES.indexOf(type) + 1) % CROP_TYPES.length]
    row.type = nextType
    row.crop.set(nextType, 0.01)
    return { kg, name, nextName: CROPS[nextType].name }
  },

  /** 巡园模式 E 键 / 面板按钮：采摘指定温室行（仅成熟行可采） */
  harvestRow(rowNo) {
    const row = this.gh.rows.find((r) => r.i === Number(rowNo))
    if (!row || !row.crop.ripe) return false
    const { kg, name, nextName } = this._harvestRow(row)
    this.pushEvent(`采摘完成：第 ${row.i} 行${name} +${kg}kg，换茬改种${nextName}`, 'ok')
    return kg
  },

  /** 一键采摘：采收温室内所有成熟行并换茬补苗，返回采收行数 */
  harvestAllCrops() {
    const ripeRows = this.gh.rows.filter((r) => r.crop.ripe)
    if (!ripeRows.length) {
      this.pushEvent('一键采摘：智慧温室暂无成熟待采收的作物', 'info')
      return 0
    }
    let total = 0
    const detail = []
    for (const row of ripeRows) {
      const { kg, name } = this._harvestRow(row)
      total += kg
      detail.push(`第${row.i}行${name}+${kg}kg`)
    }
    this.pushEvent(`一键采摘：${ripeRows.length} 行温室作物采收完成，共 +${total}kg（${detail.join('、')}），已换茬补苗`, 'ok')
    return ripeRows.length
  },

  /** 手动催长温室行：进度前进 delta（默认 20%），便于巡园时观察完整周期并测试采摘 */
  advanceRow(rowNo, delta = 0.2) {
    const row = this.gh.rows.find((r) => r.i === Number(rowNo))
    if (!row || row.crop.ripe) return false
    const before = row.crop.g
    const g = clamp(before + (Number(delta) || 0.2), 0, 1)
    row.crop.reset(g)
    if (g >= 1) row.crop.addHour(0, 1)
    const name = CROPS[row.type].name
    this.pushEvent(`生长干预：第 ${row.i} 行${name} ${Math.round(before * 100)}% → ${Math.round(g * 100)}%${row.crop.ripe ? '，已成熟可采摘' : ''}`, 'info')
    return true
  },

  /** 温室行当前可执行的 E 键动作（仅成熟行可采摘） */
  rowAction(rowNo) {
    const row = this.gh.rows.find((r) => r.i === Number(rowNo))
    if (!row || !row.crop.ripe) return null
    return { type: 'harvest', label: '采摘', icon: '🧺' }
  },

  // —— 共享菜园：单块地农事操作 ——
  getPlot(id) { return this.garden.plots.find((p) => p.id === Number(id)) || null },

  _plotFx(p, type, text) {
    p.fx = { id: (p.fx ? p.fx.id : 0) + 1, type, text }
  },

  _addWeed(plot) {
    if (!plot || plot.weeds.length >= RULES.weed.perPlotMax) return null
    const weed = {
      id: this.weedSeq++,
      x: rand(-1.45, 1.45),
      z: rand(-1.05, 1.05),
      size: rand(0.75, 1.25),
      kind: Math.random() < 0.5 ? 0 : 1
    }
    plot.weeds.push(weed)
    return weed
  },

  /** 按优先级返回当前地块最合适的 E 键动作 */
  plotAction(plotId) {
    const p = this.getPlot(plotId)
    if (!p || !p.claimed) return null
    if (p.weeds.length) return { type: 'weed', label: '拔草', icon: '🌿', weedId: p.weeds[0].id }
    if (!p.crop) return { type: 'plant', label: '埋种子', icon: '🌱', seed: this._nextSeed() }
    if (p.crop.ripe) return { type: 'harvest', label: '采摘', icon: '🧺' }
    if (p.moisture < RULES.plot.dry + 18) return { type: 'water', label: '浇水', icon: '💧' }
    return { type: 'water', label: '浇水', icon: '💧' }
  },

  _nextSeed() {
    const counts = CROP_TYPES.map((t) => ({ type: t, n: this.garden.plots.filter((p) => p.crop && p.crop.type === t).length }))
    counts.sort((a, b) => a.n - b.n)
    return counts[0].type
  },

  /** E 键：按地块状态执行埋种子 / 浇水 / 除草 / 采摘 */
  interactPlot(plotId, opt = {}) {
    const p = this.getPlot(plotId)
    if (!p || !p.claimed) return null
    const act = this.plotAction(p.id)
    if (opt.action && opt.action !== act.type) act.type = opt.action
    if (act.type === 'weed') return this.weedPlot(p.id, opt.weedId)
    if (act.type === 'plant') return this.plantPlot(p.id, opt.seed || act.seed)
    if (act.type === 'harvest') return this.harvestPlot(p.id)
    return this.waterPlot(p.id)
  },

  plantPlot(plotId, type) {
    const p = this.getPlot(plotId)
    if (!p || !p.claimed) return false
    if (p.crop) return false
    const t = CROPS[type] ? type : this._nextSeed()
    p.tag = t
    p.crop = new Crop(0, 0, t)
    p.crop.cycleDays = Math.round(p.crop.cycleDays * 1.25 * 10) / 10 // 露地栽培略慢于温室
    this._plotFx(p, 'plant', `🌱 播种 ${CROPS[t].name}`)
    this.pushEvent(`播种：${p.id} 号地块埋下${CROPS[t].icon}${CROPS[t].name}种子`, 'ok')
    return true
  },

  waterPlot(plotId) {
    const p = this.getPlot(plotId)
    if (!p || !p.claimed) return false
    p.moisture = clamp(p.moisture + 42, 0, 100)
    p.wateredAt = this.simHoursTotal
    this.stats.water += 0.35
    this._plotFx(p, 'water', '💧 浇水灌溉')
    this.pushEvent(`灌溉：${p.id} 号地块浇水，土壤含水升至 ${p.moisture.toFixed(0)}%`, 'ok')
    return true
  },

  /** 真实除草：按 weedId 拔除对应的一株实体杂草，否则拔除第一株 */
  weedPlot(plotId, weedId = null) {
    const p = this.getPlot(plotId)
    if (!p || !p.weeds.length) return false
    const idx = weedId == null ? 0 : p.weeds.findIndex((w) => w.id === Number(weedId))
    const at = idx >= 0 ? idx : 0
    const [weed] = p.weeds.splice(at, 1)
    this._plotFx(p, 'weed', '🌿 拔除杂草')
    this.pushEvent(`除草：${p.id} 号地块拔除第 ${weed.id} 株杂草，剩余 ${p.weeds.length} 株`, 'ok')
    return true
  },

  harvestPlot(plotId) {
    const p = this.getPlot(plotId)
    if (!p || !p.crop || !p.crop.ripe) return false
    const name = CROPS[p.crop.type].name
    const [lo, hi] = CROPS[p.crop.type].yieldKg
    const kg = Math.max(1, Math.round(rand(lo, hi) * 0.7))
    this.stats.todayYield += kg
    this.stats.totalYield += kg
    p.harvests++
    p.crop = null
    p.tag = null
    p.moisture = clamp(p.moisture - 8, 0, 100)
    this._plotFx(p, 'harvest', `🧺 采摘 +${kg}kg`)
    this.pushEvent(`采摘完成：${p.id} 号地块${name} +${kg}kg，地块已清空可再次播种`, 'ok')
    return true
  },

  /** 手动催长：让指定地块作物进度前进 delta（默认 20%），便于巡园时观察完整周期变化 */
  advancePlot(plotId, delta = 0.2) {
    const p = this.getPlot(plotId)
    if (!p || !p.crop || p.crop.ripe) return false
    const before = p.crop.g
    const g = clamp(before + (Number(delta) || 0.2), 0, 1)
    p.crop.reset(g)
    if (g >= 1) p.crop.addHour(0, 1)
    const name = CROPS[p.crop.type].name
    this._plotFx(p, 'grow', p.crop.ripe ? `✨ ${name} 成熟` : `🌿 生长 ${Math.round(g * 100)}%`)
    this.pushEvent(`生长干预：${p.id} 号地块${name} ${Math.round(before * 100)}% → ${Math.round(g * 100)}%${p.crop.ripe ? '，已成熟可采摘' : ''}`, 'info')
    return true
  },

  /** 一键派园丁执行指定地块农事（进入巡园模式时由玩家亲自操作） */
  dispatchGardenTask(plotId, action) {
    const p = this.getPlot(plotId)
    if (!p || !p.claimed) return false
    this.gardenQueue = this.gardenQueue.filter((q) => !(q.plot === p.id && q.action === action))
    this.gardenQueue.push({ plot: p.id, action, at: this.simHoursTotal })
    this.pushEvent(`已指派园丁前往 ${p.id} 号地块${action === 'plant' ? '播种' : action === 'water' ? '浇水' : action === 'weed' ? '除草' : '采摘'}`, 'info')
    return true
  },

  /** 巡园模式：园丁交由玩家操控，自动任务排队 */
  setPlayerMode(on) {
    const w = this.worker
    if (on) {
      if (w.state === 'free') return
      this._preFree = { state: w.state }
      w.state = 'free'
      this.pushEvent('巡园模式：园丁自由行动，可用 E 键与菜园地块互动', 'info')
    } else {
      if (w.state !== 'free') return
      const prev = this._preFree && this._preFree.state
      w.state = prev === 'work' && w.task ? 'work' : prev === 'walk' && w.task ? 'walk' : w.task ? 'walk' : 'idle'
      this._preFree = null
      this.pushEvent('已退出巡园模式，园丁恢复自动作业', 'info')
    }
  },

  dispatchWeeding() {
    const wp = this.garden.plots.filter((p) => p.weeds.length).sort((a, b) => b.weeds.length - a.weeds.length)[0]
    if (!wp) {
      this.pushEvent('菜园除草检查：未发现需处理的杂草', 'ok')
      return
    }
    const weed = wp.weeds[0]
    if (this.worker.task && this.worker.task.type === 'weed') {
      this.pushEvent('园丁正在除草，请稍候', 'info')
      return
    }
    if (this.worker.state === 'work') {
      this.forceWeed = true
      this.pushEvent('园丁正在完成当前任务，除草已排队', 'info')
      return
    }
    this._startTask({ type: 'weed', label: `拔除 ${wp.id} 号地块杂草`, plot: wp.id, weedId: weed.id, x: wp.x, z: wp.z + 2.2, work: 0.25 })
    this.pushEvent('手动派遣：园丁前往菜园除草', 'info')
  },

  _startTask(task) {
    const w = this.worker
    w.task = task; w.targetX = task.x; w.targetZ = task.z; w.state = 'walk'; w.arrived = false
    if (task.type !== 'patrol') this.pushEvent(`园丁出发：${task.label}`, 'info')
  },

  onArrive() { this.worker.arrived = true },

  update(dtReal) {
    const dtH = this.time.update(dtReal)
    if (dtH <= 0) return
    this.simHoursTotal += dtH

    if (this.time.dayKey !== this.lastDayKey) this._rollover()

    this._weather(dtH)
    this._environment(dtH)
    this._automation(dtH, dtReal)
    this._crops(dtH)
    this._worker(dtH)
    this._meters(dtH)
  },

  _rollover() {
    this.lastDayKey = this.time.dayKey
    this.series.yield7.push(Math.round(this.stats.todayYield || rand(1900, 2100)))
    if (this.series.yield7.length > 7) this.series.yield7.shift()
    this.pushEvent(`新的一天开始，昨日产量 ${Math.round(this.stats.todayYield)}kg，水电数据已归档`, 'info')
    this.stats.todayYield = 0
    this.stats.power = 0
    this.stats.water = 0
  },

  _weather(dtH) {
    this.weatherTimer -= dtH
    if (this.weatherTimer > 0) return
    const next = this.weather === 'sunny'
      ? (Math.random() < 0.65 ? 'cloudy' : 'rain')
      : this.weather === 'cloudy'
        ? (Math.random() < 0.5 ? 'sunny' : 'rain')
        : 'sunny'
    this.weather = next
    this.weatherTimer = next === 'sunny' ? rand(16, 40) : next === 'cloudy' ? rand(8, 18) : rand(3, 8)
    const sunEl = Math.sin(((this.time.hour - 6) / 12) * Math.PI)
    const name = next === 'sunny' ? (sunEl > 0.65 ? '大太阳' : '晴') : { cloudy: '多云', rain: '降雨' }[next]
    this.pushEvent(`天气转为「${name}」${next === 'rain' ? '，天窗已联动防雨关闭' : next === 'sunny' && sunEl > 0.65 ? '，强光高温时段天窗/遮阳联动' : ''}`, next === 'rain' ? 'warn' : 'info')
  },

  _environment(dtH) {
    const h = this.time.hour
    const sunEl = Math.sin(((h - 6) / 12) * Math.PI) // >0 白天，12 点最高
    const wf = { sunny: 1, cloudy: 0.45, rain: 0.16 }[this.weather]
    const e = this.env

    const tempT = 19 + 9 * clamp(sunEl, -0.5, 1) * (this.weather === 'rain' ? 0.5 : 1) + rand(-0.4, 0.4)
    const luxT = Math.max(0, sunEl) ** 1.2 * 68000 * wf
    const humT = clamp(78 - (tempT - 20) * 1.5 + (this.weather === 'rain' ? 18 : this.weather === 'cloudy' ? 8 : 0), 35, 96)

    e.temp = lerp(e.temp, tempT, clamp(dtH * 0.6, 0, 1))
    e.lux = lerp(e.lux, luxT, clamp(dtH * 2.5, 0, 1))
    e.humidity = lerp(e.humidity, humT, clamp(dtH * 0.5, 0, 1))
    e.co2 = lerp(e.co2, 420 - (this.gh.lightsOn ? 30 : 0) + rand(-8, 8), clamp(dtH, 0, 1))

    // 土壤湿度：蒸散下降，降雨/灌溉回升
    let d = -(0.5 + (e.lux / 68000) * 1.1 + Math.max(0, e.temp - 24) * 0.08)
    if (this.weather === 'rain') d += 7
    if (this.gh.irrigating) d += 11
    if (this.garden.sprinklersOn) d += 6
    e.soil = clamp(e.soil + d * dtH, 12, 95)

    // 棚内环境：天窗打开时排热降湿，雨天湿度升高，遮阳减弱升温
    const g = this.gh
    const ventK = g.ventOpen
    const gTempT = e.temp
      + (sunEl > 0 ? 6.5 * clamp(sunEl, 0, 1) * (1 - g.shadeDeploy * 0.5) : 1.8)
      - ventK * 2.8 - (g.fansOn ? 2.6 : 0) + (g.lightsOn ? 1.2 : 0)
    const gHumT = e.humidity + 8 + (this.weather === 'rain' ? 10 : 0)
      - ventK * 14 - (g.fansOn ? 5 : 0) + (g.irrigating ? 10 : 0)
    g.temp = lerp(g.temp, gTempT, clamp(dtH * 0.7, 0, 1))
    g.humidity = lerp(g.humidity, clamp(gHumT, 28, 98), clamp(dtH * 0.7, 0, 1))

    // 土壤传感器 S-01（基质温度滞后于气温；EC 随水分涨落；电量缓降）
    const ss = this.soilSensor
    ss.temp = lerp(ss.temp, g.temp - 2.8 + rand(-0.15, 0.15), clamp(dtH * 0.22, 0, 1))
    ss.moisture = clamp(lerp(e.soil, this.garden.plots.reduce((a, p) => a + p.moisture, 0) / this.garden.plots.length, 0.35) + rand(-1.5, 1.5), 10, 98)
    ss.ec = lerp(ss.ec, clamp(1.4 + (70 - ss.moisture) * 0.03, 0.8, 3.0), clamp(dtH * 0.4, 0, 1))
    ss.ph = 6.4 + Math.sin(this.simHoursTotal / 6) * 0.15
    ss.battery = Math.max(5, ss.battery - dtH * 0.006)
  },

  _automation(dtH, dtReal = dtH) {
    const g = this.gh, e = this.env, h = this.time.hour, m = this.manual
    const actDt = clamp(dtReal, 0, 0.1) // 机械开合按真实时间响应，不受时间倍率影响

    // —— 温室天窗：高温 / 高湿 / 大太阳强光自动打开排热除湿；降雨 / 夜间低温自动关闭保温 ——
    const isNight = h < 6 || h >= 19
    let ventWanted = false
    let ventReason = ''
    if (m.vent !== null) {
      ventWanted = m.vent
      ventReason = m.vent ? '手动强制开启' : '手动强制关闭'
    } else if (this.weather === 'rain') {
      ventWanted = false
      ventReason = '降雨防雨 · 自动关闭'
    } else if (isNight && g.temp <= RULES.vent.openTemp && g.humidity <= RULES.vent.openHum) {
      ventWanted = false
      ventReason = '夜间保温 · 自动关闭'
    } else if (g.ventMode === 'open') {
      // 滞回保持：温度 > 关闭阈值 或 湿度 > 关闭阈值 时继续通风
      if (g.temp > RULES.vent.closeTemp || g.humidity > RULES.vent.closeHum) {
        ventWanted = true
        ventReason = g.temp > RULES.vent.closeTemp
          ? `持续通风 · 棚温 ${g.temp.toFixed(1)}℃ > ${RULES.vent.closeTemp}℃`
          : `持续除湿 · 棚湿 ${g.humidity.toFixed(0)}% > ${RULES.vent.closeHum}%`
      } else {
        ventWanted = false
        ventReason = `温湿度回落 ${g.temp.toFixed(1)}℃ / ${g.humidity.toFixed(0)}% · 关闭保温`
      }
    } else if (g.temp > RULES.vent.openTemp) {
      ventWanted = true
      ventReason = `棚内高温 ${g.temp.toFixed(1)}℃ > ${RULES.vent.openTemp}℃`
    } else if (g.humidity > RULES.vent.openHum) {
      ventWanted = true
      ventReason = `棚内高湿 ${g.humidity.toFixed(0)}% > ${RULES.vent.openHum}%`
    } else if (e.lux > RULES.vent.maxLux && g.temp > RULES.vent.openTemp - 3) {
      ventWanted = true
      ventReason = `大太阳强光 ${(e.lux / 1000).toFixed(0)}klux · 开窗排热`
    } else {
      ventWanted = false
      ventReason = isNight ? '夜间低温 · 保温关闭' : '温湿度适宜 · 保温关闭'
    }
    if (ventWanted !== (g.ventMode === 'open')) {
      g.ventMode = ventWanted ? 'open' : 'closed'
      this.pushEvent(`天窗自动${ventWanted ? '打开' : '关闭'}（${ventReason}）`, this.weather === 'rain' && !ventWanted ? 'warn' : 'info')
    }
    g.ventReason = ventReason
    g.ventOpen = lerp(g.ventOpen, ventWanted ? 1 : 0, clamp(actDt * 2.2, 0, 1))

    // —— 遮阳板 ——
    let mode
    if (m.shade !== null) mode = m.shade ? 'closed' : 'open'
    else if (e.lux > RULES.shade.luxOverride) mode = 'sun-shade'
    else if (h >= RULES.shade.openHour && h < RULES.shade.closeHour) mode = 'open'
    else mode = 'closed'
    if (mode !== g.shadeMode) {
      const msg = {
        open: `${this.time.clock} 遮阳板自动打开（采光）`,
        closed: `${this.time.clock} 遮阳板自动关闭（保温）`,
        'sun-shade': `光照 ${Math.round(e.lux)} lux 超过 ${RULES.shade.luxOverride}，遮阳板展开遮阳`
      }
      this.pushEvent(msg[mode], mode === 'sun-shade' ? 'warn' : 'info')
      g.shadeMode = mode
    }
    const target = m.shade !== null ? m.shade : mode === 'open' ? 0 : mode === 'sun-shade' ? 0.7 : 1
    g.shadeDeploy = lerp(g.shadeDeploy, target ? 1 : 0, clamp(actDt * 2.6, 0, 1))

    // —— 补光灯 ——
    let wantLights
    if (m.lights !== null) wantLights = m.lights
    else {
      const inPeriod = h >= RULES.light.from && h < RULES.light.to
      wantLights = g.lightsOn
        ? inPeriod && e.lux < RULES.light.offLux
        : inPeriod && e.lux < RULES.light.onLux
    }
    if (wantLights !== g.lightsOn) {
      g.lightsOn = wantLights
      const inPeriod = h >= RULES.light.from && h < RULES.light.to
      this.pushEvent(wantLights
        ? `光照降至 ${Math.round(e.lux)} lux（<${RULES.light.onLux}），补光灯自动开启`
        : inPeriod
          ? `光照恢复 ${Math.round(e.lux)} lux，补光灯自动关闭`
          : `已过光周期（${RULES.light.from}:00–${RULES.light.to}:00），补光灯自动关闭`, wantLights ? 'warn' : 'info')
    }

    // —— 通风风机 ——
    let wantFans
    if (m.fans !== null) wantFans = m.fans
    else wantFans = g.fansOn ? g.temp > RULES.fan.offTemp : g.temp > RULES.fan.onTemp
    if (wantFans !== g.fansOn) {
      g.fansOn = wantFans
      this.pushEvent(wantFans
        ? `棚内温度 ${g.temp.toFixed(1)}℃ 超过 ${RULES.fan.onTemp}℃，风机启动通风`
        : `棚内温度回落至 ${g.temp.toFixed(1)}℃，风机停止`, wantFans ? 'warn' : 'info')
    }

    // —— 浇水（湿度阈值触发 + 定时灌溉；下雨自动暂停）——
    let wantSpray
    if (m.spray !== null) wantSpray = m.spray
    else wantSpray = this.weather !== 'rain' && (g.irrigating ? e.soil < RULES.water.soilHigh : e.soil < RULES.water.soilLow)
    if (wantSpray !== g.irrigating) {
      g.irrigating = wantSpray
      this.pushEvent(wantSpray
        ? `土壤湿度 ${e.soil.toFixed(0)}% 低于阈值 ${RULES.water.soilLow}%，自动浇水启动`
        : this.weather === 'rain'
          ? '检测到降雨，自动浇水暂停'
          : `土壤湿度回升至 ${e.soil.toFixed(0)}%，浇水停止`, wantSpray ? 'warn' : 'info')
    }

    const hh = Math.floor(h)

    // —— 菜园喷灌（阈值触发 + 定时 + 手动；下雨自动暂停）——
    const gSpray = this.garden
    const gSched = RULES.garden.schedule.includes(hh) && (h - hh) < 0.5
    let wantG
    if (m.gardenSpray !== null) wantG = m.gardenSpray
    else wantG = this.weather !== 'rain' && (gSched || (gSpray.sprinklersOn ? e.soil < RULES.garden.soilHigh : e.soil < RULES.garden.soilLow))
    if (wantG !== gSpray.sprinklersOn) {
      gSpray.sprinklersOn = wantG
      this.pushEvent(wantG
        ? (gSched ? `${hh}:00 定时灌溉启动（共享菜园喷灌）` : `土壤湿度 ${e.soil.toFixed(0)}% 低于阈值 ${RULES.garden.soilLow}%，菜园喷灌启动`)
        : this.weather === 'rain'
          ? '检测到降雨，菜园喷灌暂停'
          : `菜园喷灌停止，土壤湿度回升至 ${e.soil.toFixed(0)}%`, 'info')
    }

    // —— 菜园灭虫灯（夜间物理灭虫）——
    let wantBug
    if (m.bugs !== null) wantBug = m.bugs
    else wantBug = h >= RULES.bug.from || h < RULES.bug.to
    if (wantBug !== this.garden.bugsOn) {
      this.garden.bugsOn = wantBug
      this.pushEvent(wantBug ? '入夜：菜园灭虫灯自动开启（物理灭虫）' : '白天：菜园灭虫灯自动关闭', 'info')
    }

    // —— 单块地含水量：喷灌/降雨补水，晴天蒸散变干 ——
    for (const p of this.garden.plots) {
      let dm = -(0.55 + (e.lux / 68000) * 1.2 + Math.max(0, e.temp - 24) * 0.06)
      if (this.weather === 'rain') dm += 8
      if (gSpray.sprinklersOn) dm += 5.5
      p.moisture = clamp(p.moisture + dm * dtH, 5, 100)
    }

    // —— 杂草滋生（真实单株实体）——
    this.weedAcc += dtH * 0.35
    while (this.weedAcc >= 1) {
      this.weedAcc -= 1
      this._addWeed(this.garden.plots[Math.floor(Math.random() * this.garden.plots.length)])
    }
    const weedTotal = this.garden.plots.reduce((s, p) => s + p.weeds.length, 0)
    if (weedTotal >= RULES.weed.alertCount && !this.warnedWeeds) {
      this.warnedWeeds = true
      this.pushEvent(`菜园杂草累计 ${weedTotal} 株，达到处理阈值，已派遣园丁除草`, 'warn')
    }
    if (weedTotal < RULES.weed.alertCount) this.warnedWeeds = false
  },

  _crops(dtH) {
    const e = this.env, g = this.gh
    const lightF = clamp(e.lux / 60000, 0, 1)
    const effLight = g.lightsOn ? Math.max(lightF, 0.55) : lightF
    const waterF = e.soil >= 40 ? 1 : 0.35
    const tempF = g.temp > 14 && g.temp < 36 ? 1 : 0.5
    const factor = clamp(effLight * 0.45 + waterF * 0.35 + tempF * 0.2, 0.05, 1)

    for (const row of g.rows) row.crop.addHour(dtH, factor)

    // 菜园：只有已播种的地块才生长，且取决于本块含水量、光照与杂草竞争
    for (const p of this.garden.plots) {
      if (!p.crop || p.crop.ripe) continue
      const pw = clamp(p.moisture / 55, 0.12, 1.15)
      const pf = clamp(lightF * 0.5 + pw * 0.32 + (e.temp > 10 ? 0.2 : 0.05), 0.04, 1.15)
      p.crop.addHour(dtH, pf * Math.max(0.25, 1 - p.weeds.length * 0.1))
    }
  },

  /** 园丁自动任务：采摘 → 除草 → 播种 → 浇水 → 巡检 → 巡逻 */
  _pickTask() {
    const plots = this.garden.plots
    const ripeRow = this.gh.rows.find((r) => r.crop.ripe)
    const ripePlot = plots.find((p) => p.ripe)
    const weedPlot = plots.filter((p) => p.weeds.length).sort((a, b) => b.weeds.length - a.weeds.length)[0]
    const dryPlot = plots.filter((p) => p.crop && !p.crop.ripe && p.moisture < RULES.plot.dry).sort((a, b) => a.moisture - b.moisture)[0]
    const emptyPlot = plots.find((p) => p.claimed && !p.crop)

    if (this.forceWeed) {
      this.forceWeed = false
      if (weedPlot) return { type: 'weed', label: `拔除 ${weedPlot.id} 号地块杂草`, plot: weedPlot.id, weedId: weedPlot.weeds[0].id, x: weedPlot.x, z: weedPlot.z + 2.2, work: 0.25 }
    }
    if (ripeRow) return { type: 'harvest', label: `采收第 ${ripeRow.i} 行成熟${CROPS[ripeRow.type].name}`, row: ripeRow.i, x: ripeRow.x, z: ripeRow.z + 2.4, work: 0.35 }
    if (ripePlot) return { type: 'plotHarvest', label: `采摘 ${ripePlot.id} 号地块${CROPS[ripePlot.crop.type].name}`, plot: ripePlot.id, x: ripePlot.x, z: ripePlot.z + 2.2, work: 0.35 }
    if (weedPlot && (this.warnedWeeds || weedPlot.weeds.length >= 2)) return { type: 'weed', label: `拔除 ${weedPlot.id} 号地块杂草`, plot: weedPlot.id, weedId: weedPlot.weeds[0].id, x: weedPlot.x, z: weedPlot.z + 2.2, work: 0.25 }
    if (dryPlot) return { type: 'plotWater', label: `浇灌 ${dryPlot.id} 号地块`, plot: dryPlot.id, x: dryPlot.x, z: dryPlot.z + 2.2, work: 0.25 }
    if (emptyPlot && this.simHoursTotal > 2) return { type: 'plotPlant', label: `在 ${emptyPlot.id} 号地块埋种子`, plot: emptyPlot.id, seed: this._nextSeed(), x: emptyPlot.x, z: emptyPlot.z + 2.2, work: 0.35 }
    if (this.simHoursTotal >= this.nextInspectAt) {
      const pt = INSPECT_POINTS[this.inspectIdx % INSPECT_POINTS.length]
      this.inspectIdx++
      this.nextInspectAt = this.simHoursTotal + rand(5, 9)
      return { type: 'inspect', label: `巡检${pt.name}`, x: pt.x, z: pt.z + 1.6, work: 0.25 }
    }
    const pt = PATROL_ROUTE[this.worker.patrolIdx % PATROL_ROUTE.length]
    return { type: 'patrol', label: '园区环线巡逻', x: pt.x, z: pt.z, work: 0.06 }
  },

  _worker(dtH) {
    const w = this.worker
    if (w.state === 'free') return
    if (w.state === 'work') {
      w.workT -= dtH
      if (w.workT <= 0) this._finishTask()
      return
    }
    if (w.state === 'walk') {
      // 位置由 3D 场景推进，到位后场景调用 onArrive()
      if (w.arrived) {
        w.arrived = false
        w.state = 'work'
        w.workT = w.task.work
      }
      return
    }
    // 手动指派优先
    const q = this.gardenQueue.shift()
    if (q) {
      const p = this.getPlot(q.plot)
      if (p && p.claimed) {
        const type = { plant: 'plotPlant', water: 'plotWater', weed: 'weed', harvest: 'plotHarvest' }[q.action]
        const label = { plant: '播种', water: '浇水', weed: '除草', harvest: '采摘' }[q.action]
        this._startTask({ type, action: q.action, label: `${label}：${p.id} 号地块`, plot: p.id, weedId: q.action === 'weed' && p.weeds.length ? p.weeds[0].id : null, seed: this._nextSeed(), x: p.x, z: p.z + 2.2, work: 0.3 })
        return
      }
    }
    const task = this._pickTask()
    if (task) this._startTask(task)
  },

  _finishTask() {
    const w = this.worker, t = w.task
    w.state = 'idle'; w.task = null
    if (!t) return
    if (t.type === 'patrol') { w.patrolIdx++; return }
    if (t.type === 'harvest') {
      const row = this.gh.rows.find((r) => r.i === t.row)
      // 园丁到场前若该行已被手动/一键采摘，则本次任务自动作废，避免误采新一茬
      if (row && row.crop.ripe) {
        const { kg, name, nextName } = this._harvestRow(row)
        this.pushEvent(`采收完成：第 ${t.row} 行${name} +${kg}kg，换茬改种${nextName}`, 'ok')
      }
    } else if (t.type === 'weed') {
      this.weedPlot(t.plot, t.weedId)
    } else if (t.type === 'plotPlant') {
      this.plantPlot(t.plot, t.seed || this._nextSeed())
    } else if (t.type === 'plotWater') {
      this.waterPlot(t.plot)
    } else if (t.type === 'plotHarvest') {
      this.harvestPlot(t.plot)
    } else if (t.type === 'inspect') {
      if (Math.random() < 0.18) this.pushEvent(`巡检发现${t.label.replace('巡检', '')}通信不稳，已生成告警工单`, 'warn')
      else this.pushEvent(`${t.label}巡检完成，设备运行正常`, 'ok')
    }
  },

  _meters(dtH) {
    const g = this.gh
    this.stats.power += dtH * (4 + (g.lightsOn ? 18 : 0) + (g.fansOn ? 6 : 0) + (g.irrigating ? 3 : 0) + (this.garden.sprinklersOn ? 5 : 0)
      + (this.garden.bugsOn ? 1 : 0))
    this.stats.water += dtH * ((g.irrigating ? 3 : 0) + (this.garden.sprinklersOn ? 5 : 0))
    const bucket = Math.floor(this.simHoursTotal)
    if (bucket !== this.lastHourBucket) {
      this.lastHourBucket = bucket
      this.series.power24.push(Math.round(this.stats.power / Math.max(1, this.time.hour) * 1))
      this.series.water24.push(Math.round(this.stats.water))
      if (this.series.power24.length > 24) this.series.power24.shift()
      if (this.series.water24.length > 24) this.series.water24.shift()
    }
  },

  getSnapshot() {
    const g = this.gh, e = this.env
    const plots = this.garden.plots
    const weedTotal = plots.reduce((s, p) => s + p.weeds.length, 0)
    const claimed = plots.filter((p) => p.claimed)
    return {
      clock: this.time.clock, dayStr: this.time.dayStr, hour: this.time.hour,
      speed: this.time.speed, paused: this.time.paused,
      weather: this.weather,
      weatherLabel: { sunny: e.lux >= 52000 ? '大太阳' : '晴', cloudy: '多云', rain: '降雨' }[this.weather],
      daylight: Math.max(0, Math.sin(Math.PI * Math.max(0, Math.min(1, (this.time.hour - 6) / 12)))),
      night: this.time.hour < 6 || this.time.hour >= 18.5,
      dayPhase: this.time.hour < 5.5 ? '深夜' : this.time.hour < 8 ? '清晨' : this.time.hour < 11 ? '上午'
        : this.time.hour < 14 ? '正午' : this.time.hour < 17 ? '下午' : this.time.hour < 19 ? '黄昏' : '夜晚',
      env: { temp: e.temp, humidity: e.humidity, lux: e.lux, co2: e.co2, soil: e.soil },
      gh: {
        temp: g.temp, humidity: g.humidity, shadeDeploy: g.shadeDeploy, shadeMode: g.shadeMode,
        ventOpen: g.ventOpen, ventMode: g.ventMode, ventReason: g.ventReason,
        lightsOn: g.lightsOn, fansOn: g.fansOn, irrigating: g.irrigating,
        ripeCount: g.rows.filter((r) => r.crop.ripe).length,
        rows: g.rows.map((r) => ({
          i: r.i, x: r.x, type: r.type, name: CROPS[r.type].name, icon: CROPS[r.type].icon, color: CROPS[r.type].color,
          stage: r.crop.stageName, stageIdx: r.crop.stage, stageProgress: r.crop.stageProgress,
          g: r.crop.g, ripe: r.crop.ripe, cycleDays: r.crop.cycleDays,
          ageDays: r.crop.ageDays, daysLeft: r.crop.daysLeft, harvests: r.harvests || 0
        }))
      },
      garden: {
        sprinklersOn: this.garden.sprinklersOn, bugsOn: this.garden.bugsOn, weeds: weedTotal,
        claimed: claimed.length, total: plots.length,
        planted: plots.filter((p) => p.crop && !p.crop.ripe).length,
        empty: claimed.filter((p) => !p.crop).length,
        ripeCount: plots.filter((p) => p.ripe).length,
        plots: plots.map((p) => ({
          id: p.id, claimed: p.claimed, status: p.status, moisture: Math.round(p.moisture),
          weeds: p.weeds.length, harvests: p.harvests,
          type: p.crop ? p.crop.type : null,
          name: p.crop ? CROPS[p.crop.type].name : null,
          icon: p.crop ? CROPS[p.crop.type].icon : null,
          color: p.crop ? CROPS[p.crop.type].color : null,
          stage: p.crop ? p.crop.stageName : '空地',
          g: p.crop ? p.crop.g : 0,
          cycleDays: p.crop ? p.crop.cycleDays : 0,
          ageDays: p.crop ? p.crop.ageDays : 0,
          daysLeft: p.crop ? p.crop.daysLeft : 0,
          ripe: p.ripe,
          action: p.claimed ? this.plotAction(p.id) : null
        }))
      },
      soilSensor: { ...this.soilSensor },
      devices: {
        sensors: { run: 117 + (g.lightsOn ? 1 : 0), idle: 1, warn: g.irrigating ? 2 : 1, off: 2 },
        controls: { run: 70 + (g.fansOn ? 2 : 0), idle: 2, warn: 1, off: 1 }
      },
      stats: { ...this.stats, todayYield: Math.round(this.stats.todayYield) },
      series: { power24: [...this.series.power24], water24: [...this.series.water24], yield7: [...this.series.yield7] },
      events: this.events.slice(0, 40),
      worker: { state: this.worker.state, task: this.worker.task ? this.worker.task.label : null },
      manual: { ...this.manual },
      rules: RULES,
      stages: STAGES
    }
  }
}

engine.init()
