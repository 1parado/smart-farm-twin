<script setup>
import { farm } from '../store/farmStore.js'
import SparkLine from './SparkLine.vue'
</script>

<template>
  <section class="panel">
    <div class="panel-head">今日水电<span class="sub-r">近 24h 趋势</span></div>
    <div class="util">
      <div class="uline">
        <div class="uinfo">
          <span class="k">用电量</span>
          <span class="v">{{ Math.round(farm.snap.stats.power).toLocaleString() }}<i>kWh</i></span>
        </div>
        <SparkLine :data="farm.snap.series.power24" color="#4be3b4" :width="120" :height="30" />
      </div>
      <div class="uline">
        <div class="uinfo">
          <span class="k">用水量</span>
          <span class="v">{{ Math.round(farm.snap.stats.water) }}<i>m³</i></span>
        </div>
        <SparkLine :data="farm.snap.series.water24" color="#54a5e6" :width="120" :height="30" />
      </div>
      <div class="uline yield">
        <div class="uinfo">
          <span class="k">近 7 日产量</span>
          <span class="v mini">{{ farm.snap.series.yield7[6] || 0 }}<i>kg/日</i></span>
        </div>
        <div class="bars">
          <span v-for="(v, i) in farm.snap.series.yield7" :key="i" :style="{ height: (v / Math.max(...farm.snap.series.yield7) * 100) + '%' }"></span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.util { display: flex; flex-direction: column; justify-content: space-between; gap: 6px; height: calc(100% - 24px); }
.uline { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.uinfo { display: flex; flex-direction: column; }
.uinfo .k { font-size: 10px; color: var(--text2); }
.uinfo .v { font-size: 16px; font-weight: 700; color: var(--text); font-variant-numeric: tabular-nums; }
.uinfo .v i { font-size: 9px; color: var(--text2); font-style: normal; margin-left: 2px; font-weight: 400; }
.uinfo .v.mini { font-size: 13px; }
.bars { display: flex; align-items: flex-end; gap: 3px; height: 30px; width: 120px; }
.bars span { flex: 1; background: linear-gradient(180deg, var(--accent), rgba(75, 227, 180, 0.25)); border-radius: 2px 2px 0 0; min-height: 3px; }
@media (max-width: 1279px) {
  .util { gap: 4px; }
  .uline { gap: 6px; }
  .uinfo .k { font-size: 9px; }
  .uinfo .v { font-size: 14px; }
  .uinfo .v.mini { font-size: 12px; }
  .uline :deep(svg) { width: 92px; }
  .bars { width: 92px; height: 26px; }
}
</style>
