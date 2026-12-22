<script setup>
import { farm } from '../store/farmStore.js'
</script>

<template>
  <section class="panel">
    <div class="panel-head">设备运行<span class="sub-r">共 207 台</span></div>
    <div class="dev">
      <div class="devrow">
        <span class="dic sensors">监测</span>
        <div class="dnums">
          <span><i class="g"></i>运行 {{ farm.snap.devices.sensors.run }}</span>
          <span><i class="b"></i>待机 {{ farm.snap.devices.sensors.idle }}</span>
          <span><i class="a"></i>告警 {{ farm.snap.devices.sensors.warn }}</span>
          <span><i class="x"></i>离线 {{ farm.snap.devices.sensors.off }}</span>
        </div>
      </div>
      <div class="devrow">
        <span class="dic controls">控制</span>
        <div class="dnums">
          <span><i class="g"></i>运行 {{ farm.snap.devices.controls.run }}</span>
          <span><i class="b"></i>待机 {{ farm.snap.devices.controls.idle }}</span>
          <span><i class="a"></i>告警 {{ farm.snap.devices.controls.warn }}</span>
          <span><i class="x"></i>离线 {{ farm.snap.devices.controls.off }}</span>
        </div>
      </div>
      <div class="devrow">
        <span class="dic status">温室</span>
        <div class="chips">
          <span class="chip" :class="{ on: farm.snap.gh.lightsOn }">补光灯</span>
          <span class="chip" :class="{ on: farm.snap.gh.fansOn }">风机</span>
          <span class="chip" :class="{ on: farm.snap.gh.irrigating }">喷淋</span>
          <span class="chip" :class="{ on: farm.snap.gh.shadeDeploy > 0.5 }">遮阳</span>
        </div>
      </div>
      <div class="devrow">
        <span class="dic factory">工厂</span>
        <div class="chips">
          <span class="chip" :class="{ on: farm.snap.factory.lightsOn }">LED 补光</span>
          <span class="chip" :class="{ on: farm.snap.factory.fansOn }">通风</span>
          <span class="chip" :class="{ on: farm.snap.factory.nutrientOn }">营养液</span>
          <span class="chip" :class="{ on: farm.snap.garden.bugsOn }">灭虫灯</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.dev { display: flex; flex-direction: column; gap: 8px; }
.devrow { display: flex; align-items: center; gap: 10px; }
.dic { font-size: 11px; padding: 3px 8px; border-radius: 5px; color: var(--text); white-space: nowrap; }
.dic.sensors { background: rgba(75, 227, 180, 0.16); }
.dic.controls { background: rgba(84, 165, 230, 0.18); }
.dic.status { background: rgba(143, 180, 217, 0.14); }
.dic.factory { background: rgba(176, 75, 227, 0.18); }
.dnums { display: flex; gap: 10px; font-size: 11px; color: var(--text2); flex-wrap: wrap; }
.dnums span { display: flex; align-items: center; gap: 4px; }
.dnums i { width: 6px; height: 6px; border-radius: 50%; display: inline-block; }
.dnums .g { background: var(--accent); } .dnums .b { background: var(--series2); }
.dnums .a { background: var(--warn); } .dnums .x { background: #6b7680; }
.chips { display: flex; gap: 6px; flex-wrap: wrap; }
.chip { font-size: 11px; padding: 2px 8px; border-radius: 4px; color: var(--text2); border: 1px solid rgba(143, 180, 217, 0.25); }
.chip.on { color: #06231a; background: var(--accent); border-color: var(--accent); font-weight: 700; }
@media (max-width: 1279px) {
  .dev { gap: 5px; }
  .devrow { gap: 6px; }
  .dic { font-size: 10px; padding: 2px 6px; }
  .dnums { gap: 5px 7px; font-size: 10px; }
  .chip { font-size: 10px; padding: 1px 6px; }
}
</style>
