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
      巡园中：WASD 移动 · 按住左键转视角 · E 互动设备
    </template>
    <template v-else>
      <span class="wdot" :class="farm.snap.worker.state"></span>
      园丁：{{ farm.snap.worker.task || '园区环线巡逻' }}
    </template>
  </div>
</template>

<style scoped>
.chips-top { position: absolute; top: 118px; left: 50%; transform: translateX(-50%); display: flex; gap: 10px; z-index: 17; }
.chipbtn {
  font-size: 12px; padding: 5px 14px; border-radius: 7px; cursor: pointer;
  color: var(--text2); background: var(--bg-panel); border: 1px solid var(--border); backdrop-filter: blur(6px);
}
.chipbtn.on { color: var(--accent); border-color: var(--accent); box-shadow: 0 0 10px rgba(75, 227, 180, 0.25); }
.toolbar {
  position: absolute; bottom: 208px; left: 50%; transform: translateX(-50%); z-index: 17;
  display: flex; align-items: center; gap: 8px; padding: 8px 12px;
  background: var(--bg-panel); border: 1px solid var(--border); border-radius: 10px; backdrop-filter: blur(6px);
  max-width: 92vw;
}
.worker-pill {
  position: absolute; bottom: 208px; left: 50%; transform: translateX(-50%); z-index: 17;
  display: flex; align-items: center; gap: 7px; padding: 7px 16px;
  font-size: 12px; color: var(--text2);
  background: var(--bg-panel); border: 1px solid var(--border); border-radius: 20px; backdrop-filter: blur(6px);
}
.wdot { width: 8px; height: 8px; border-radius: 50%; background: #6b7680; }
.wdot.walk { background: var(--series2); animation: blink 1s infinite; }
.wdot.work { background: var(--accent); animation: blink 0.6s infinite; }
@keyframes blink { 50% { opacity: 0.35; } }
@media (max-width: 1279px) {
  .toolbar { bottom: 158px; flex-wrap: wrap; justify-content: center; max-width: 88vw; }
  .worker-pill { bottom: 164px; }
}
</style>
