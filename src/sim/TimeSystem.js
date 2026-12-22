// 时间系统：真实时间推进 + 可加速（1x / 60x / 600x / 3600x）
export class TimeSystem {
  constructor(start = new Date(2026, 11, 18, 17, 24)) {
    this.date = new Date(start)
    this.speed = 60 // 仿真秒 / 真实秒
    this.paused = false
  }

  /** 推进 dtReal 秒，返回推进的仿真小时数 */
  update(dtReal) {
    if (this.paused) return 0
    const simSec = dtReal * this.speed
    this.date = new Date(this.date.getTime() + simSec * 1000)
    return simSec / 3600
  }

  get hour() {
    const d = this.date
    return d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600
  }

  get clock() {
    const d = this.date
    const p = (n) => String(n).padStart(2, '0')
    return `${p(d.getHours())}:${p(d.getMinutes())}`
  }

  get dayStr() {
    const d = this.date
    const p = (n) => String(n).padStart(2, '0')
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
  }

  get dayKey() {
    const d = this.date
    return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
  }

  /** 0~1，一天中的位置（用于太阳角度） */
  get dayFraction() {
    return this.hour / 24
  }
}
