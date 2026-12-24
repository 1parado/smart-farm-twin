<script setup>
import { computed, ref } from 'vue'
import { farm, setCropProgress, ripenAllCrops, harvestRow, harvestAllCrops } from '../store/farmStore.js'
import { CROPS, THRESH } from '../sim/Crop.js'

const rows = computed(() => (farm.snap.gh.rows || []).map((r) => ({
  ...r,
  ticks: THRESH[CROPS[r.type].stages.length].slice(1, -1)
})))
const ripeCount = computed(() => rows.value.filter((r) => r.ripe).length)
const avg = computed(() => rows.value.length
  ? Math.round(rows.value.reduce((s, r) => s + r.g, 0) / rows.value.length * 100)
  : 0)
const fmt = (v, d = 1) => Number(v).toFixed(d)

const progressTargets = [0, 25, 50, 75, 100]
const target = ref(50)
</script>

<template>
  <section class="panel crop-panel">
    <div class="panel-head">温室作物周期
      <span class="sub-r">3 品种 · 平均 {{ avg }}%<template v-if="ripeCount"> · 待采收 {{ ripeCount }} 行</template></span>
    </div>
    <div class="crop-tools">
      <select v-model.number="target" class="crop-select" aria-label="选择生长进度">
        <option v-for="p in progressTargets" :key="p" :value="p">{{ p }}%</option>
      </select>
      <button class="crop-btn" @click="rows.forEach((r) => setCropProgress(r.i, target))">设置全部进度</button>
      <button class="crop-btn primary" @click="ripenAllCrops()">⚡ 一键全部成熟</button>
      <button class="crop-btn harvest" :disabled="!ripeCount" :title="ripeCount ? `采摘 ${ripeCount} 行成熟作物并换茬补苗` : '暂无成熟作物'" @click="harvestAllCrops()">🧺 一键采摘</button>
    </div>
    <div class="crop-rows">
      <div v-for="r in rows" :key="r.i" class="crop-row" :class="{ ripe: r.ripe }">
        <span class="rno">{{ String(r.i).padStart(2, '0') }}</span>
        <span class="rname" :style="{ color: r.color }">{{ r.icon }} {{ r.name }}</span>
        <span class="rstage">{{ r.stage }}</span>
        <div class="rbar">
          <i :style="{ width: (r.g * 100).toFixed(1) + '%', background: r.ripe ? 'var(--warn)' : r.color }"></i>
          <em v-for="(tk, idx) in r.ticks" :key="idx" :style="{ left: (tk * 100).toFixed(1) + '%' }"></em>
        </div>
        <span class="rpct">{{ r.ripe ? '待采收' : Math.round(r.g * 100) + '%' }}</span>
        <button
          v-if="r.ripe"
          class="row-ripe harvest"
          :title="`采摘第 ${r.i} 行${r.name}（+产量并换茬补苗）`"
          @click="harvestRow(r.i)"
        >🧺</button>
        <button v-else class="row-ripe" :title="`让第 ${r.i} 行${r.name}立即成熟`" @click="setCropProgress(r.i, 1)">⚡</button>
      </div>
    </div>
    <div class="crop-foot">
      <span>周期 生菜 3.5天 / 黄瓜 5天 / 番茄 7天（仿真时间）</span>
      <span>⚡ 手动干预成熟；🧺 一键采摘 · 巡园模式靠近后按 E 采摘</span>
    </div>
  </section>
</template>

<style scoped>
.crop-panel { display: flex; flex-direction: column; }
.crop-tools { display: flex; gap: 5px; align-items: center; margin: 0 0 6px; flex-wrap: nowrap; }
.crop-select, .crop-btn, .row-ripe {
  font-size: 10px; border-radius: 5px; cursor: pointer;
  color: var(--text); background: rgba(143, 180, 217, 0.1); border: 1px solid rgba(143, 180, 217, 0.25);
}
.crop-select { padding: 3px 4px; }
.crop-btn { padding: 3px 7px; white-space: nowrap; }
.crop-btn:hover, .row-ripe:hover { background: rgba(143, 180, 217, 0.2); }
.crop-btn.primary { color: #06231a; background: var(--warn); border-color: var(--warn); font-weight: 700; }
.crop-btn.primary:hover { filter: brightness(1.12); }
.crop-btn.harvest { color: #06231a; background: var(--accent); border-color: var(--accent); font-weight: 700; }
.crop-btn.harvest:hover:not(:disabled) { filter: brightness(1.12); }
.crop-btn:disabled { opacity: 0.35; cursor: not-allowed; }
.row-ripe.harvest { width: 18px; color: #06231a; background: var(--accent); border-color: var(--accent); }
.crop-rows { display: flex; flex-direction: column; justify-content: space-between; gap: 2px; flex: 1; min-height: 0; }
.crop-row { display: grid; grid-template-columns: 16px 60px 32px 1fr 38px 18px; align-items: center; gap: 4px; font-size: 10.5px; height: 18px; }
.row-ripe { padding: 0 0; line-height: 1.1; height: 16px; }
.rno { color: var(--text2); font-size: 9px; font-variant-numeric: tabular-nums; }
.rname { font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rstage { color: var(--text2); white-space: nowrap; overflow: hidden; }
.ripe .rstage { color: var(--warn); }
.rbar { position: relative; height: 6px; border-radius: 3px; background: rgba(143, 180, 217, 0.16); overflow: hidden; }
.rbar i { display: block; height: 100%; border-radius: 3px; transition: width 0.2s linear; }
.rbar em { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(6, 20, 24, 0.55); }
.rpct { text-align: right; color: var(--text); font-variant-numeric: tabular-nums; }
.ripe .rpct { color: var(--warn); font-weight: 700; }
.crop-foot {
  margin-top: 5px; padding-top: 4px; border-top: 1px solid rgba(143, 180, 217, 0.14);
  display: flex; justify-content: space-between; gap: 6px; flex-wrap: wrap;
  font-size: 8.5px; color: var(--text2); line-height: 1.3;
}
@media (max-width: 1279px) {
  .crop-row { grid-template-columns: 14px 52px 30px 1fr 34px 16px; gap: 3px; font-size: 9.5px; height: 16px; }
  .crop-tools { margin: 0 0 4px; }
  .crop-btn, .crop-select { font-size: 9px; padding: 2px 5px; }
  .crop-foot { font-size: 8px; margin-top: 4px; padding-top: 3px; }
}
</style>
