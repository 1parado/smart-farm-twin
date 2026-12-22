// 仿真引擎：环境模拟 + 自动化规则 + 作物生长 + 园丁任务
// 纯 JS，不依赖 Vue / Three；UI 与 3D 场景都从这里读取状态
import { TimeSystem } from './TimeSystem.js'
import { Crop, STAGES } from './Crop.js'

export const SPEEDS = [1, 60, 600, 3600]
export const SPEED_LABELS = { 1: '1x', 60: '60x', 600: '600x', 3600: '3600x' }

// —— 自动化阈值（大屏上会展示，体现“智能化逻辑”）——
export const RULES = {
  shade: { openHour: 6.5, closeHour: 18.5, luxOverride: 55000 }, // 遮阳板：06:30 打开采光 / 18:30 关闭保温 / 强光遮阳
  light: { onLux: 10000, offLux: 16000, from: 5, to: 23 },       // 补光灯：光照不足且处于光周期时开启
  water: { soilLow: 45, soilHigh: 72, schedule: [6, 18] },       // 浇水：土壤湿度低于阈值触发 + 每日定时灌溉
  fan: { onTemp: 30, offTemp: 27 },                              // 风机：棚内超温通风
  weed: { alertCount: 6, perPlotMax: 5 },                        // 杂草：累计达到阈值派园丁除草
  garden: { soilLow: 45, soilHigh: 68, schedule: [6, 18] },      // 菜园喷灌：阈值触发 + 每日定时
  bug: { from: 18.5, to: 5.5 },                                  // 灭虫灯：夜间自动开启（物理灭虫）
  factory: { lightFrom: 6, lightTo: 22, fanOnTemp: 26, fanOffTemp: 24, nutrientEveryH: 2 } // 工厂：光周期/通风/营养液
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const lerp = (a, b, t) => a + (b - a) * t
const rand = (a, b) => a + Math.random() * (b - a)

class GreenhouseRow {
  constructor(i, x, z, progress) {
    this.i = i; this.x = x; this.z = z
    this.crop = new Crop(7, progress)
  }
}

class Plot {
  constructor(id, x, z, claimed) {
    this.id = id; this.x = x; this.z = z; this.claimed = claimed
    this.crop = new Crop(10, rand(0.05, 0.9))
    this.weeds = 0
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
  inspectIdx: 0,
  nextInspectAt: 4,
  warnedWeeds: false,

  env: { temp: 24, humidity: 66, lux: 8000, co2: 420, soil: 58 },
  gh: { temp: 26, humidity: 72, shadeDeploy: 0, shadeMode: 'open', lightsOn: false, fansOn: false, irrigating: false, rows: [] },
  garden: { sprinklersOn: false, bugsOn: true, plots: [] },
  factory: { lightsOn: true, fansOn: false, nutrientOn: false, temp: 27 },
  // 温室内土壤传感器 S-01：土温 / 含水 / EC / pH / 电量
  soilSensor: { temp: 22.6, moisture: 58, ec: 1.8, ph: 6.4, battery: 96 },

  manual: { shade: null, lights: null, fans: null, spray: null, gardenSpray: null, bugs: null, fLights: null, fFans: null, fNutrient: null },

  worker: {
    x: -12, z: 10, state: 'idle', // idle | walk | work | free
    targetX: 0, targetZ: 0, task: null, workT: 0, arrived: false, patrolIdx: 0
  },
  forceWeed: false,

  stats: { todayYield: 2008, totalYield: 42680, onlineRate: 98, alerts: 2, power: 3428, water: 156 },
  series: { power24: [], water24: [], yield7: [1780, 1920, 1856, 2010, 1988, 2104, 2008] },
  events: [],

  init() {
    // 温室 6 行番茄，错峰生长，便于观察完整周期
    const prog = [0.12, 0.34, 0.55, 0.72, 0.93, 0.02]
    for (let i = 0; i < 6; i++) {
      this.gh.rows.push(new GreenhouseRow(i + 1, -37 + i * 4.6, 0, prog[i]))
    }
    // 共享菜园 16 块（4x4），12 已认领 / 4 待认领
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const id = r * 4 + c + 1
        this.garden.plots.push(new Plot(id, 14 + c * 5, 12 + r * 4.6, id <= 12))
      }
    }
    for (let i = 0; i < 24; i++) {
      this.series.power24.push(Math.round(120 + 90 * Math.sin((i - 6) / 24 * Math.PI * 2) + rand(-12, 12)))
      this.series.water24.push(Math.round(5 + 4 * Math.max(0, Math.sin((i - 8) / 24 * Math.PI * 2)) + rand(-1, 1)))
    }
    this.lastDayKey = this.time.dayKey
    this.pushEvent('数字孪生系统已连接，207 台设备在线', 'ok')
    this.pushEvent('温室土壤传感器 S-01 上线：回传土温 / 含水 / EC / pH', 'ok')
    this.pushEvent('自动化策略已加载：遮阳 / 补光 / 浇水 / 通风 / 除草', 'info')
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

  /** 巡园模式：园丁交由玩家操控，自动任务排队 */
  setPlayerMode(on) {
    const w = this.worker
    if (on) {
      if (w.state === 'free') return
      this._preFree = { state: w.state }
      w.state = 'free'
      this.pushEvent('巡园模式：园丁自由行动，自动任务已排队', 'info')
    } else {
      if (w.state !== 'free') return
      const prev = this._preFree && this._preFree.state
      w.state = prev === 'work' && w.task ? 'work' : prev === 'walk' && w.task ? 'walk' : w.task ? 'walk' : 'idle'
      this._preFree = null
      this.pushEvent('已退出巡园模式，园丁恢复自动作业', 'info')
    }
  },

  dispatchWeeding() {
    const wp = this.garden.plots.filter((p) => p.weeds > 0).sort((a, b) => b.weeds - a.weeds)[0]
    if (!wp) {
      this.pushEvent('菜园除草检查：未发现需处理的杂草', 'ok')
      return
    }
    if (this.worker.task && this.worker.task.type === 'weeding') {
      this.pushEvent('园丁正在除草，请稍候', 'info')
      return
    }
    if (this.worker.state === 'work') {
      this.forceWeed = true
      this.pushEvent('园丁正在完成当前任务，除草已排队', 'info')
      return
    }
    this.worker.task = { type: 'weeding', label: `清理 ${wp.id} 号地块杂草`, plot: wp.id, x: wp.x, z: wp.z + 2.2, work: 0.3 }
    this.worker.targetX = wp.x
    this.worker.targetZ = wp.z + 2.2
    this.worker.state = 'walk'
    this.worker.arrived = false
    this.pushEvent('手动派遣：园丁前往菜园除草', 'info')
  },

  onArrive() { this.worker.arrived = true },

  update(dtReal) {
    const dtH = this.time.update(dtReal)
    if (dtH <= 0) return
    this.simHoursTotal += dtH

    if (this.time.dayKey !== this.lastDayKey) this._rollover()

    this._weather(dtH)
    this._environment(dtH)
    this._automation(dtH)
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
    const name = { sunny: '晴', cloudy: '多云', rain: '降雨' }[next]
    this.pushEvent(`天气转为「${name}」`, next === 'rain' ? 'warn' : 'info')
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

    // 棚内环境
    const g = this.gh
    g.temp = e.temp + (sunEl > 0 ? 6 * clamp(sunEl, 0, 1) * (1 - g.shadeDeploy * 0.45) : 2) - (g.fansOn ? 2.6 : 0) + (g.lightsOn ? 1.2 : 0)
    g.humidity = clamp(e.humidity + 8 - (g.fansOn ? 5 : 0) + (g.irrigating ? 10 : 0), 30, 98)

    // 土壤传感器 S-01（基质温度滞后于气温；EC 随水分涨落；电量缓降）
    const ss = this.soilSensor
    ss.temp = lerp(ss.temp, g.temp - 2.8 + rand(-0.15, 0.15), clamp(dtH * 0.22, 0, 1))
    ss.moisture = clamp(e.soil + rand(-1.5, 1.5), 10, 98)
    ss.ec = lerp(ss.ec, clamp(1.4 + (70 - e.soil) * 0.03, 0.8, 3.0), clamp(dtH * 0.4, 0, 1))
    ss.ph = 6.4 + Math.sin(this.simHoursTotal / 6) * 0.15
    ss.battery = Math.max(5, ss.battery - dtH * 0.006)
  },

  _automation(dtH) {
    const g = this.gh, e = this.env, h = this.time.hour, m = this.manual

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
    g.shadeDeploy = lerp(g.shadeDeploy, target ? 1 : 0, clamp(dtH * 2.2, 0, 1))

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

    // —— 浇水（湿度阈值触发 + 定时灌溉）——
    let wantSpray
    if (m.spray !== null) wantSpray = m.spray
    else wantSpray = g.irrigating ? e.soil < RULES.water.soilHigh : e.soil < RULES.water.soilLow
    if (wantSpray !== g.irrigating) {
      g.irrigating = wantSpray
      this.pushEvent(wantSpray
        ? `土壤湿度 ${e.soil.toFixed(0)}% 低于阈值 ${RULES.water.soilLow}%，自动浇水启动`
        : `土壤湿度回升至 ${e.soil.toFixed(0)}%，浇水停止`, wantSpray ? 'warn' : 'info')
    }

    const hh = Math.floor(h)

    // —— 菜园喷灌（阈值触发 + 定时 + 手动）——
    const gSpray = this.garden
    const gSched = RULES.garden.schedule.includes(hh) && (h - hh) < 0.5
    let wantG
    if (m.gardenSpray !== null) wantG = m.gardenSpray
    else wantG = gSched || (gSpray.sprinklersOn ? e.soil < RULES.garden.soilHigh : e.soil < RULES.garden.soilLow)
    if (wantG !== gSpray.sprinklersOn) {
      gSpray.sprinklersOn = wantG
      this.pushEvent(wantG
        ? (gSched ? `${hh}:00 定时灌溉启动（共享菜园喷灌）` : `土壤湿度 ${e.soil.toFixed(0)}% 低于阈值 ${RULES.garden.soilLow}%，菜园喷灌启动`)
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

    // —— 植物工厂：LED 层架补光（16h 光周期）——
    const f = this.factory
    let wantFL
    if (m.fLights !== null) wantFL = m.fLights
    else wantFL = h >= RULES.factory.lightFrom && h < RULES.factory.lightTo
    if (wantFL !== f.lightsOn) {
      f.lightsOn = wantFL
      this.pushEvent(wantFL
        ? `工厂进入光照期（${RULES.factory.lightFrom}:00–${RULES.factory.lightTo}:00），LED 层架开启`
        : '工厂光照期结束，LED 层架关闭', 'info')
    }

    // —— 工厂通风空调（温度迟滞）——
    f.temp = lerp(f.temp, e.temp + 2 + (f.lightsOn ? 4 : 0) - (f.fansOn ? 3 : 0), clamp(dtH, 0, 1))
    let wantFF
    if (m.fFans !== null) wantFF = m.fFans
    else wantFF = f.fansOn ? f.temp > RULES.factory.fanOffTemp : f.temp > RULES.factory.fanOnTemp
    if (wantFF !== f.fansOn) {
      f.fansOn = wantFF
      this.pushEvent(wantFF
        ? `工厂温度 ${f.temp.toFixed(1)}℃ 偏高，通风空调启动`
        : `工厂温度回落至 ${f.temp.toFixed(1)}℃，通风空调停机`, wantFF ? 'warn' : 'info')
    }

    // —— 工厂营养液循环（每 2h 一轮 30min）——
    let wantFN
    if (m.fNutrient !== null) wantFN = m.fNutrient
    else wantFN = hh % RULES.factory.nutrientEveryH === 0 && (h - hh) < 0.5
    if (wantFN !== f.nutrientOn) {
      f.nutrientOn = wantFN
      this.pushEvent(wantFN ? '营养液循环泵启动（水肥一体化供给层架）' : '营养液循环完成，泵组待机', 'info')
    }

    // —— 杂草滋生 ——
    this.weedAcc += dtH * 0.55
    while (this.weedAcc >= 1) {
      this.weedAcc -= 1
      const plot = this.garden.plots[Math.floor(Math.random() * this.garden.plots.length)]
      if (plot.weeds < RULES.weed.perPlotMax) plot.weeds++
    }
    const weedTotal = this.garden.plots.reduce((s, p) => s + p.weeds, 0)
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
    const gardenFactor = clamp(lightF * 0.5 + waterF * 0.3 + (e.temp > 10 ? 0.2 : 0.05), 0.05, 1)
    for (const p of this.garden.plots) if (p.claimed) p.crop.addHour(dtH, gardenFactor * (1 - p.weeds * 0.08))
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
    // idle：按优先级派活（手动除草优先）
    const ripeRow = this.gh.rows.find((r) => r.crop.ripe)
    const weedPlot = this.garden.plots.filter((p) => p.weeds > 0).sort((a, b) => b.weeds - a.weeds)[0]
    let task = null
    if (this.forceWeed) {
      this.forceWeed = false
      if (weedPlot) task = { type: 'weeding', label: `清理 ${weedPlot.id} 号地块杂草`, plot: weedPlot.id, x: weedPlot.x, z: weedPlot.z + 2.2, work: 0.3 }
    } else if (ripeRow) {
      task = { type: 'harvest', label: `采收第 ${ripeRow.i} 行成熟番茄`, row: ripeRow.i, x: ripeRow.x, z: ripeRow.z + 2.4, work: 0.35 }
    } else if (weedPlot && this.warnedWeeds) {
      task = { type: 'weeding', label: `清理 ${weedPlot.id} 号地块杂草`, plot: weedPlot.id, x: weedPlot.x, z: weedPlot.z + 2.2, work: 0.3 }
    } else if (this.simHoursTotal >= this.nextInspectAt) {
      const pt = INSPECT_POINTS[this.inspectIdx % INSPECT_POINTS.length]
      this.inspectIdx++
      this.nextInspectAt = this.simHoursTotal + rand(5, 9)
      task = { type: 'inspect', label: `巡检${pt.name}`, x: pt.x, z: pt.z + 1.6, work: 0.25 }
    } else {
      // 无专项任务：沿环线持续巡逻，到点短暂停留查看
      const pt = PATROL_ROUTE[this.worker.patrolIdx % PATROL_ROUTE.length]
      task = { type: 'patrol', label: '园区环线巡逻', x: pt.x, z: pt.z, work: 0.06 }
    }
    if (task) {
      w.task = task; w.targetX = task.x; w.targetZ = task.z; w.state = 'walk'
      if (task.type !== 'patrol') this.pushEvent(`园丁出发：${task.label}`, 'info')
    }
  },

  _finishTask() {
    const w = this.worker, t = w.task
    w.state = 'idle'; w.task = null
    if (!t) return
    if (t.type === 'patrol') { w.patrolIdx++; return }
    if (t.type === 'harvest') {
      const kg = Math.round(rand(8, 15))
      this.stats.todayYield += kg
      this.stats.totalYield += kg
      const row = this.gh.rows.find((r) => r.i === t.row)
      if (row) row.crop.reset(0.01)
      this.pushEvent(`采收完成：第 ${t.row} 行番茄 +${kg}kg，已重新补苗`, 'ok')
    } else if (t.type === 'weeding') {
      const plot = this.garden.plots.find((p) => p.id === t.plot)
      if (plot) plot.weeds = Math.max(0, plot.weeds - 3)
      const left = this.garden.plots.reduce((s, p) => s + p.weeds, 0)
      this.pushEvent(`除草完成：${t.plot} 号地块已清理，园区剩余杂草 ${left} 株`, 'ok')
    } else if (t.type === 'inspect') {
      if (Math.random() < 0.18) this.pushEvent(`巡检发现${t.label.replace('巡检', '')}通信不稳，已生成告警工单`, 'warn')
      else this.pushEvent(`${t.label}巡检完成，设备运行正常`, 'ok')
    }
  },

  _meters(dtH) {
    const g = this.gh, f = this.factory
    this.stats.power += dtH * (4 + (g.lightsOn ? 18 : 0) + (g.fansOn ? 6 : 0) + (g.irrigating ? 3 : 0) + (this.garden.sprinklersOn ? 5 : 0)
      + (f.lightsOn ? 25 : 0) + (f.fansOn ? 8 : 0) + (f.nutrientOn ? 4 : 0) + (this.garden.bugsOn ? 1 : 0))
    this.stats.water += dtH * ((g.irrigating ? 3 : 0) + (this.garden.sprinklersOn ? 5 : 0) + (f.nutrientOn ? 2 : 0))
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
    const weedTotal = this.garden.plots.reduce((s, p) => s + p.weeds, 0)
    const claimed = this.garden.plots.filter((p) => p.claimed)
    return {
      clock: this.time.clock, dayStr: this.time.dayStr,
      speed: this.time.speed, paused: this.time.paused,
      weather: this.weather,
      env: { temp: e.temp, humidity: e.humidity, lux: e.lux, co2: e.co2, soil: e.soil },
      gh: {
        temp: g.temp, humidity: g.humidity, shadeDeploy: g.shadeDeploy, shadeMode: g.shadeMode,
        lightsOn: g.lightsOn, fansOn: g.fansOn, irrigating: g.irrigating,
        rows: g.rows.map((r) => ({ i: r.i, stage: r.crop.stageName, g: r.crop.g, ripe: r.crop.ripe }))
      },
      garden: {
        sprinklersOn: this.garden.sprinklersOn, bugsOn: this.garden.bugsOn, weeds: weedTotal,
        claimed: claimed.length, total: this.garden.plots.length,
        ripeCount: claimed.filter((p) => p.crop.ripe).length
      },
      factory: { ...this.factory },
      soilSensor: { ...this.soilSensor },
      devices: {
        sensors: { run: 117 + (g.lightsOn ? 1 : 0), idle: 1, warn: g.irrigating ? 2 : 1, off: 2 },
        controls: { run: 80 + (g.fansOn ? 2 : 0) + (this.factory.fansOn ? 1 : 0) + (this.factory.nutrientOn ? 1 : 0), idle: 3, warn: 1, off: 2 }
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
