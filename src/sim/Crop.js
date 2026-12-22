// 作物模型：完整生长周期（播种→发芽→幼苗→成长→开花→结果→成熟）
export const STAGES = ['播种', '发芽', '幼苗', '成长', '开花', '结果', '成熟']
// 各阶段占生长进度的阈值
const THRESHOLDS = [0, 0.06, 0.2, 0.42, 0.6, 0.78, 0.999]

export class Crop {
  /** cycleDays: 正常光照水分下一个完整周期的仿真天数 */
  constructor(cycleDays = 7, progress = 0) {
    this.cycleDays = cycleDays
    this.g = progress // 0..1
    this.ripe = false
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

  get stage() {
    const g = this.g
    let s = 0
    for (let i = THRESHOLDS.length - 1; i >= 0; i--) {
      if (g >= THRESHOLDS[i]) { s = i; break }
    }
    return s
  }

  get stageName() { return STAGES[this.stage] }

  reset(progress = 0) {
    this.g = progress
    this.ripe = false
  }
}
