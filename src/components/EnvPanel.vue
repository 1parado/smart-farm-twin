<script setup>
import { computed } from 'vue'
import { farm } from '../store/farmStore.js'

const snap = computed(() => farm.snap)
const fmt = (v, d = 1) => Number(v).toFixed(d)
const weatherIcon = computed(() => {
  const w = snap.value.weather
  if (w === 'rain') return '🌧'
  if (w === 'cloudy') return '⛅'
  return snap.value.weatherLabel === '大太阳' ? '☀️' : '☀'
})
const triggers = computed(() => {
  const s = snap.value, r = s.rules.vent
  return {
    hot: s.gh.temp > r.openTemp,
    humid: s.gh.humidity > r.openHum,
    sun: s.env.lux > r.maxLux,
    night: s.night
  }
})
</script>

<template>
  <section class="panel env-panel">
    <div class="panel-head">
      园区环境
      <span class="sub-r">
        <i class="phase" :class="{ night: snap.night }">{{ snap.night ? '🌙' : '☀' }} {{ snap.dayPhase }}</i>
        <i class="weather" :class="snap.weather">{{ weatherIcon }} {{ snap.weatherLabel }}</i>
      </span>
    </div>
    <div class="env">
      <div class="cell"><span class="k">温度</span><span class="v">{{ fmt(snap.env.temp) }}<i>°C</i></span></div>
      <div class="cell"><span class="k">湿度</span><span class="v">{{ fmt(snap.env.humidity, 0) }}<i>%</i></span></div>
      <div class="cell"><span class="k">光照</span><span class="v">{{ fmt(snap.env.lux / 1000, 1) }}<i>klux</i></span></div>
      <div class="cell" :class="{ hot: snap.env.soil < snap.rules.water.soilLow }">
        <span class="k">土壤湿度</span><span class="v">{{ fmt(snap.env.soil, 0) }}<i>%</i></span>
      </div>
      <div class="cell"><span class="k">CO₂</span><span class="v">{{ fmt(snap.env.co2, 0) }}<i>ppm</i></span></div>
      <div class="cell">
        <span class="k">棚内温/湿</span>
        <span class="v small">{{ fmt(snap.gh.temp) }}<i>°C</i><em>/ {{ fmt(snap.gh.humidity, 0) }}%</em></span>
      </div>
    </div>
    <div class="vent" :class="{ open: snap.gh.ventMode === 'open' }">
      <div class="vrow">
        <span class="vt">🪟 天窗 <b>{{ snap.gh.ventMode === 'open' ? '开启 ' + Math.round(snap.gh.ventOpen * 100) + '%' : '关闭' }}</b></span>
        <span class="vtrig">
          <i v-if="snap.weather === 'rain'" class="trig rain">🌧 防雨</i>
          <i v-if="triggers.hot" class="trig hot">🔥 超温</i>
          <i v-if="triggers.humid" class="trig hum">💧 高湿</i>
          <i v-if="triggers.sun" class="trig sun">☀ 强光</i>
          <i v-if="triggers.night" class="trig night">🌙 夜间</i>
        </span>
      </div>
      <div class="vreason">{{ snap.gh.ventReason }}</div>
      <div class="vrules">开：棚温&gt;{{ snap.rules.vent.openTemp }}℃ / 棚湿&gt;{{ snap.rules.vent.openHum }}% / 强光&gt;{{ Math.round(snap.rules.vent.maxLux / 1000) }}klux　关：降雨 · 夜间低温 · 回落至 {{ snap.rules.vent.closeTemp }}℃ 且 {{ snap.rules.vent.closeHum }}%</div>
    </div>
    <div class="sensor">
      <span class="stitle"><i class="sdot"></i>土壤传感器 S-01</span>
      <span class="sitem">土温 <b>{{ fmt(snap.soilSensor.temp) }}°C</b></span>
      <span class="sitem">含水 <b :class="{ hot: snap.soilSensor.moisture < snap.rules.water.soilLow }">{{ fmt(snap.soilSensor.moisture, 0) }}%</b></span>
      <span class="sitem">EC <b>{{ fmt(snap.soilSensor.ec) }}</b></span>
      <span class="sitem">pH <b>{{ fmt(snap.soilSensor.ph) }}</b></span>
      <span class="sitem bat">电量 <b>{{ fmt(snap.soilSensor.battery, 0) }}%</b></span>
    </div>
  </section>
</template>

<style scoped>
.env-panel { display: flex; flex-direction: column; }
.panel-head .sub-r { display: flex; align-items: center; gap: 5px; }
.phase, .weather { font-style: normal; padding: 1px 6px; border-radius: 10px; background: rgba(143, 180, 217, 0.12); border: 1px solid rgba(143, 180, 217, 0.25); white-space: nowrap; }
.phase.night { color: #a9c5f0; background: rgba(84, 165, 230, 0.14); border-color: rgba(84, 165, 230, 0.4); }
.weather.sunny { color: var(--warn); border-color: rgba(245, 200, 107, 0.45); }
.weather.rain { color: var(--series2); border-color: rgba(84, 165, 230, 0.45); }
.env { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 5px 10px; }
.cell { display: flex; flex-direction: column; min-width: 0; }
.cell .k { font-size: 10px; color: var(--text2); line-height: 1.2; }
.cell .v { font-size: 16px; font-weight: 700; color: var(--text); font-variant-numeric: tabular-nums; line-height: 1.25; white-space: nowrap; }
.cell .v.small { font-size: 14px; }
.cell .v i { font-size: 9px; color: var(--text2); font-style: normal; margin-left: 1px; font-weight: 400; }
.cell .v em { font-size: 10px; color: var(--text2); font-style: normal; font-weight: 400; }
.cell.hot .v { color: var(--warn); }
.vent {
  margin-top: 7px; padding: 5px 9px; border-radius: 8px;
  background: rgba(143, 180, 217, 0.07); border: 1px solid rgba(143, 180, 217, 0.22);
  display: flex; flex-direction: column; gap: 1px;
}
.vent.open { background: rgba(75, 227, 180, 0.09); border-color: rgba(75, 227, 180, 0.48); }
.vrow { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
.vt { font-size: 11px; color: var(--text2); white-space: nowrap; }
.vent.open .vt { color: var(--accent); }
.vt b { font-variant-numeric: tabular-nums; color: inherit; }
.vtrig { display: flex; gap: 4px; }
.trig { font-style: normal; font-size: 9px; padding: 0 5px; border-radius: 8px; white-space: nowrap; }
.trig.rain { color: #9fdcff; background: rgba(84, 165, 230, 0.18); border: 1px solid rgba(84, 165, 230, 0.5); }
.trig.hot { color: #ffb07a; background: rgba(255, 122, 107, 0.16); border: 1px solid rgba(255, 122, 107, 0.5); }
.trig.hum { color: #9fdcff; background: rgba(84, 165, 230, 0.16); border: 1px solid rgba(84, 165, 230, 0.45); }
.trig.sun { color: var(--warn); background: rgba(245, 200, 107, 0.16); border: 1px solid rgba(245, 200, 107, 0.5); }
.trig.night { color: #a9c5f0; background: rgba(84, 165, 230, 0.12); border: 1px solid rgba(84, 165, 230, 0.35); }
.vreason { font-size: 10.5px; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.vrules { font-size: 8.5px; color: var(--text2); opacity: 0.82; line-height: 1.35; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sensor {
  margin-top: auto; padding: 5px 8px; border-radius: 8px;
  background: rgba(75, 227, 180, 0.06); border: 1px solid rgba(75, 227, 180, 0.22);
  display: flex; align-items: center; gap: 4px 9px; flex-wrap: wrap;
}
.stitle { font-size: 10px; color: var(--accent); display: flex; align-items: center; gap: 5px; white-space: nowrap; }
.sdot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 6px var(--accent); animation: sblink 1.6s infinite; }
@keyframes sblink { 50% { opacity: 0.35; } }
.sitem { font-size: 10px; color: var(--text2); white-space: nowrap; }
.sitem b { color: var(--text); font-variant-numeric: tabular-nums; font-weight: 700; }
.sitem b.hot { color: var(--warn); }
.sitem.bat b { color: var(--series2); }
@media (max-width: 1279px) {
  .cell .k { font-size: 9px; }
  .cell .v { font-size: 14px; }
  .cell .v.small { font-size: 12px; }
  .vent { margin-top: 5px; padding: 4px 7px; }
  .vt, .vreason { font-size: 10px; }
  .vrules { font-size: 8px; }
  .sensor { padding: 4px 6px; gap: 3px 7px; }
  .stitle, .sitem { font-size: 9px; }
}
</style>
