<script setup>
import { farm, toggleTour, toggleVideo, togglePatrol } from '../store/farmStore.js'
import DeviceControls from './DeviceControls.vue'
</script>

<template>
  <div class="chips-top">
    <button class="chipbtn" :class="{ on: farm.patrol }" @click="togglePatrol">🚶 巡园模式</button>
    <button class="chipbtn" :class="{ on: farm.tour }" @click="toggleTour">◎ 园区巡游</button>
    <button class="chipbtn" :class="{ on: farm.video }" @click="toggleVideo">🖥 监控模拟</button>
  </div>

  <div class="toolbar" v-if="farm.view !== 'overview' && !farm.patrol">
    <DeviceControls />
  </div>

  <div class="worker-pill" v-else>
    <template v-if="farm.patrol">
      <span class="wdot walk"></span>
      巡园中：WASD 移动 · 按住左键转视角 · E 采摘成熟作物/互动
    </template>
    <template v-else>
      <span class="wdot" :class="farm.snap.worker.state"></span>
      园丁：{{ farm.snap.worker.task || '园区环线巡逻' }}
    </template>
  </div>
</template>

<style scoped>
.chips-top { position: absolute; top: 120px; left: 50%; transform: translateX(-50%); display: flex; gap: 8px; z-index: 17; }
.chipbtn {
  font-size: 12px; padding: 5px 14px; border-radius: 8px; cursor: pointer; white-space: nowrap;
  color: var(--text2); background: var(--bg-panel); border: 1px solid var(--border); backdrop-filter: blur(8px);
  transition: all 0.18s;
}
.chipbtn:hover { color: var(--text); border-color: rgba(75, 227, 180, 0.45); }
.chipbtn.on { color: var(--accent); border-color: var(--accent); box-shadow: 0 0 12px rgba(75, 227, 180, 0.25); background: rgba(12, 38, 36, 0.86); }
.toolbar {
  position: absolute; bottom: calc(var(--dock-h) + 12px); left: 50%; transform: translateX(-50%); z-index: 17;
  display: flex; align-items: center; gap: 8px; padding: 7px 11px;
  background: var(--bg-panel); border: 1px solid var(--border); border-radius: 11px; backdrop-filter: blur(10px);
  width: max-content; max-width: 92vw; box-shadow: var(--shadow);
}
.worker-pill {
  position: absolute; bottom: calc(var(--dock-h) + 12px); left: 50%; transform: translateX(-50%); z-index: 17;
  display: flex; align-items: center; gap: 7px; padding: 6px 15px;
  font-size: 12px; color: var(--text2);
  background: var(--bg-panel); border: 1px solid var(--border); border-radius: 20px; backdrop-filter: blur(10px);
  white-space: nowrap; box-shadow: var(--shadow);
}
.wdot { width: 8px; height: 8px; border-radius: 50%; background: #6b7680; }
.wdot.walk { background: var(--series2); animation: blink 1s infinite; }
.wdot.work { background: var(--accent); animation: blink 0.6s infinite; }
@keyframes blink { 50% { opacity: 0.35; } }
@media (max-width: 1279px) {
  .chips-top { top: 108px; }
  .toolbar { flex-wrap: wrap; justify-content: center; max-width: 88vw; }
}
</style>
