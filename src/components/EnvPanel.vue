<script setup>
import { farm } from '../store/farmStore.js'
const fmt = (v, d = 1) => Number(v).toFixed(d)
</script>

<template>
  <section class="panel">
    <div class="panel-head">园区环境</div>
    <div class="env">
      <div class="cell"><span class="k">温度</span><span class="v">{{ fmt(farm.snap.env.temp) }}<i>°C</i></span></div>
      <div class="cell"><span class="k">湿度</span><span class="v">{{ fmt(farm.snap.env.humidity, 0) }}<i>%</i></span></div>
      <div class="cell"><span class="k">CO₂</span><span class="v">{{ fmt(farm.snap.env.co2, 0) }}<i>ppm</i></span></div>
      <div class="cell"><span class="k">光照</span><span class="v">{{ fmt(farm.snap.env.lux / 1000, 1) }}<i>klux</i></span></div>
      <div class="cell" :class="{ hot: farm.snap.env.soil < farm.snap.rules.water.soilLow }">
        <span class="k">土壤湿度</span>
        <span class="v">{{ fmt(farm.snap.env.soil, 0) }}<i>%</i></span>
        <span class="thr">阈值 {{ farm.snap.rules.water.soilLow }}%</span>
      </div>
      <div class="cell"><span class="k">棚内温度</span><span class="v">{{ fmt(farm.snap.gh.temp) }}<i>°C</i></span></div>
    </div>
    <div class="sensor">
      <span class="stitle"><i class="sdot"></i>土壤传感器 #S-01 · 温室内</span>
      <span class="sitem">土温 <b>{{ fmt(farm.snap.soilSensor.temp) }}°C</b></span>
      <span class="sitem">含水 <b :class="{ hot: farm.snap.soilSensor.moisture < farm.snap.rules.water.soilLow }">{{ fmt(farm.snap.soilSensor.moisture, 0) }}%</b></span>
      <span class="sitem">EC <b>{{ fmt(farm.snap.soilSensor.ec) }}</b><i>mS/cm</i></span>
      <span class="sitem">pH <b>{{ fmt(farm.snap.soilSensor.ph) }}</b></span>
      <span class="sitem bat">电量 <b>{{ fmt(farm.snap.soilSensor.battery, 0) }}%</b></span>
    </div>
  </section>
</template>

<style scoped>
.env { display: grid; grid-template-columns: 1fr 1fr; gap: 7px 14px; }
.cell { display: flex; flex-direction: column; }
.cell .k { font-size: 10px; color: var(--text2); }
.cell .v { font-size: 17px; font-weight: 700; color: var(--text); font-variant-numeric: tabular-nums; }
.cell .v i { font-size: 10px; color: var(--text2); font-style: normal; margin-left: 2px; font-weight: 400; }
.cell.hot .v { color: var(--warn); }
.thr { font-size: 9px; color: var(--warn); opacity: 0.8; }
.sensor {
  margin-top: 10px; padding: 8px 10px; border-radius: 8px;
  background: rgba(75, 227, 180, 0.06); border: 1px solid rgba(75, 227, 180, 0.25);
  display: flex; align-items: center; gap: 12px; flex-wrap: wrap;
}
.stitle { font-size: 11px; color: var(--accent); display: flex; align-items: center; gap: 6px; white-space: nowrap; }
.sdot { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 6px var(--accent); animation: sblink 1.6s infinite; }
@keyframes sblink { 50% { opacity: 0.35; } }
.sitem { font-size: 11px; color: var(--text2); white-space: nowrap; }
.sitem b { color: var(--text); font-variant-numeric: tabular-nums; font-weight: 700; }
.sitem i { font-style: normal; font-size: 9px; color: var(--text2); margin-left: 2px; }
.sitem b.hot { color: var(--warn); }
.sitem.bat b { color: var(--series2); }
@media (max-width: 1279px) {
  .sensor { margin-top: 7px; padding: 6px 8px; gap: 8px 10px; }
  .stitle { font-size: 10px; }
  .sitem { font-size: 10px; }
}
@media (max-width: 1279px) {
  .env { gap: 4px 10px; }
  .cell .k { font-size: 9px; }
  .cell .v { font-size: 15px; }
  .cell .v i { font-size: 9px; }
  .thr { font-size: 8px; }
}
</style>
