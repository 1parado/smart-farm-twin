// 作物模型：完整生长周期（不同品种各有阶段与周期）
export const STAGES = ['播种', '发芽', '幼苗', '成长', '开花', '结果', '成熟']

// 温室作物品种：周期天数 / 阶段名 / 结果方式 / 单茬产量
export const CROPS = {
  tomato: {
    name: '番茄', icon: '🍅', color: '#e8684b', cycleDays: 7,
    stages: ['播种', '发芽', '幼苗', '成长', '开花', '结果', '成熟'],
    yieldKg: [9, 16]
  },
  cucumber: {
    name: '黄瓜', icon: '🥒', color: '#4be3b4', cycleDays: 5,
    stages: ['播种', '发芽', '幼苗', '成长', '开花', '结果', '成熟'],
    yieldKg: [8, 14]
  },
  lettuce: {
    name: '生菜', icon: '🥬', color: '#9cd65c', cycleDays: 3.5,
    stages: ['播种', '发芽', '幼苗', '成长', '结球', '成熟'],
    yieldKg: [5, 10]
  }
}
export const CROP_TYPES = Object.keys(CROPS)

// 各阶段数对应的进度阈值
export const THRESH = {
  7: [0, 0.06, 0.2, 0.42, 0.6, 0.78, 0.999],
  6: [0, 0.07, 0.22, 0.45, 0.68, 0.999]
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

export class Crop {
  /** cycleDays: 正常光照水分下一个完整周期的仿真天数（显式传入时覆盖品种默认） */
  constructor(cycleDays = 7, progress = 0, type = null) {
    this.type = type
    this.cycleDays = type ? CROPS[type].cycleDays : cycleDays
    this.g = progress // 0..1
    this.ripe = false
  }

  /** 换茬：切换品种并重算周期 */
  set(type, progress = 0) {
    this.type = type
    this.cycleDays = CROPS[type].cycleDays
    this.reset(progress)
  }

  /**
   * 推进 dtH 仿真小时
   * @param factor 0..1 环境适宜度（光照/水分/温度综合）
   */
  addHour(dtH, factor) {
    if (this.g >= 1) { this.ripe = true; return }
    this.g = Math.min(1, this.g + (dtH / (24 * this.cycleDays)) * factor)
    if (this.g >= 1) this.ripe = true
  }

  get stages() { return this.type ? CROPS[this.type].stages : STAGES }

  get stage() {
    const th = THRESH[this.stages.length] || THRESH[7]
    const g = this.g
    let s = 0
    for (let i = th.length - 1; i >= 0; i--) {
      if (g >= th[i]) { s = i; break }
    }
    return s
  }

  get stageName() { return this.stages[this.stage] }

  /** 当前阶段内进度 0..1 */
  get stageProgress() {
    const th = THRESH[this.stages.length] || THRESH[7]
    const s = this.stage
    const a = th[s], b = s + 1 < th.length ? th[s + 1] : 1
    return clamp((this.g - a) / (b - a), 0, 1)
  }

  /** 已生长 / 距离成熟的仿真天数 */
  get ageDays() { return this.g * this.cycleDays }
  get daysLeft() { return Math.max(0, (1 - this.g) * this.cycleDays) }

  reset(progress = 0) {
    this.g = progress
    this.ripe = false
  }
}
