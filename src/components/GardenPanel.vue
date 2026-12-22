<script setup>
import { farm } from '../store/farmStore.js'
</script>

<template>
  <section class="panel">
    <div class="panel-head">共享菜园<span class="sub-r">灌溉 {{ farm.snap.garden.sprinklersOn ? '进行中' : '定时 06:00/18:00' }}</span></div>
    <div class="garden">
      <div class="donut">
        <svg viewBox="0 0 70 70" width="70" height="70">
          <circle cx="35" cy="35" r="28" fill="none" stroke="rgba(143,180,217,0.18)" stroke-width="7" />
          <circle cx="35" cy="35" r="28" fill="none" stroke="#4be3b4" stroke-width="7" stroke-linecap="round"
            :stroke-dasharray="`${(farm.snap.garden.claimed / farm.snap.garden.total) * 176} 176`"
            transform="rotate(-90 35 35)" />
          <text x="35" y="33" text-anchor="middle" class="dn">{{ farm.snap.garden.claimed }}</text>
          <text x="35" y="46" text-anchor="middle" class="dl">已认领</text>
        </svg>
      </div>
      <div class="grow">
        <div class="row"><span>地块总数</span><b>{{ farm.snap.garden.total }} 块</b></div>
        <div class="row"><span>已认领</span><b>{{ farm.snap.garden.claimed }} 块</b></div>
        <div class="row"><span>待认领</span><b class="amber">{{ farm.snap.garden.total - farm.snap.garden.claimed }} 块</b></div>
        <div class="row"><span>杂草</span><b :class="{ amber: farm.snap.garden.weeds >= farm.snap.rules.weed.alertCount }">{{ farm.snap.garden.weeds }} 株</b></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.garden { display: flex; align-items: center; gap: 12px; }
.donut .dn { fill: var(--text); font-size: 18px; font-weight: 700; }
.donut .dl { fill: var(--text2); font-size: 9px; }
.grow { flex: 1; }
.row { display: flex; justify-content: space-between; font-size: 12px; color: var(--text2); padding: 2px 0; }
.row b { color: var(--text); font-variant-numeric: tabular-nums; }
.amber { color: var(--warn) !important; }
@media (max-width: 1279px) {
  .garden { gap: 8px; }
  .donut svg { width: 54px; height: 54px; }
  .donut .dn { font-size: 15px; }
  .donut .dl { font-size: 8px; }
  .row { font-size: 10.5px; padding: 1px 0; }
}
</style>
