<script setup>
import { computed } from 'vue'
import { farm, openDevice, harvestRow } from '../store/farmStore.js'
import { DEVICES } from '../three/world/devices.js'

const dev = computed(() => DEVICES.find((d) => d.id === farm.nearId) || null)
const row = computed(() => (farm.nearRow ? farm.snap.gh.rows.find((r) => r.i === farm.nearRow) || null : null))
// 优先级：温室成熟行可采摘 > 设备互动 > 温室未成熟行提示
const ripeRow = computed(() => (row.value && row.value.ripe ? row.value : null))
const showDev = computed(() => !ripeRow.value && !!dev.value)
const growRow = computed(() => (!ripeRow.value && !dev.value && row.value ? row.value : null))

function doHarvest() {
  if (ripeRow.value) harvestRow(ripeRow.value.i)
}
</script>

<template>
  <Transition name="pill">
    <div v-if="farm.patrol && !farm.modal && ripeRow" class="near-pill harvest">
      <span class="ndot"></span>
      <span class="nicon">🧺</span>
      <span class="nname">第 {{ ripeRow.i }} 行{{ ripeRow.icon }}{{ ripeRow.name }}已成熟</span>
      <span class="nkey">E</span>
      <span class="nact">采摘</span>
      <button class="nclick" @click="doHarvest">立即采摘</button>
    </div>
  </Transition>
  <Transition name="pill">
    <div v-if="farm.patrol && !farm.modal && showDev" class="near-pill">
      <span class="ndot"></span>
      <span class="nicon">{{ dev.icon }}</span>
      <span class="nname">{{ dev.name }}</span>
      <span class="nkey">E</span>
      <span class="nact">{{ dev.readonly ? '查看数据' : '调整参数' }}</span>
      <button class="nclick" @click="openDevice(dev.id)">互动</button>
    </div>
  </Transition>
  <Transition name="pill">
    <div v-if="farm.patrol && !farm.modal && growRow" class="near-pill grow">
      <span class="ndot"></span>
      <span class="nicon">{{ growRow.icon }}</span>
      <span class="nname">第 {{ growRow.i }} 行{{ growRow.name }}</span>
      <span class="nact">{{ growRow.stage }} {{ Math.round(growRow.g * 100) }}% · 成熟后可按 E 采摘</span>
    </div>
  </Transition>
</template>

<style scoped>
.near-pill {
  position: absolute; bottom: 262px; left: 50%; transform: translateX(-50%); z-index: 18;
  display: flex; align-items: center; gap: 9px; padding: 9px 16px;
  background: rgba(8, 26, 28, 0.92); border: 1px solid rgba(75, 227, 180, 0.55);
  border-radius: 24px; backdrop-filter: blur(8px);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.45), 0 0 14px rgba(75, 227, 180, 0.15);
  font-size: 13px; color: var(--text); white-space: nowrap;
}
.near-pill.harvest {
  border-color: rgba(245, 200, 107, 0.75);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.45), 0 0 18px rgba(245, 200, 107, 0.22);
}
.ndot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 8px var(--accent); animation: nb 1.2s infinite; }
.near-pill.harvest .ndot { background: var(--warn); box-shadow: 0 0 8px var(--warn); }
.near-pill.grow .ndot { background: var(--series2); box-shadow: 0 0 8px var(--series2); }
@keyframes nb { 50% { opacity: 0.3; } }
.nicon { font-size: 15px; }
.nname { font-weight: 700; letter-spacing: 1px; }
.nkey {
  font-size: 11px; font-weight: 700; color: #06231a; background: var(--accent);
  border-radius: 4px; padding: 2px 7px; box-shadow: 0 2px 0 rgba(0, 0, 0, 0.3);
}
.near-pill.harvest .nkey { background: var(--warn); }
.nact { color: var(--text2); font-size: 12px; }
.near-pill.harvest .nact { color: var(--warn); font-weight: 700; }
.nsub { font-size: 11px; color: var(--text2); }
.nclick {
  margin-left: 4px; font-size: 12px; padding: 4px 12px; border-radius: 14px; cursor: pointer;
  color: var(--accent); background: rgba(75, 227, 180, 0.12); border: 1px solid rgba(75, 227, 180, 0.5);
}
.nclick:hover { background: rgba(75, 227, 180, 0.25); }
.near-pill.harvest .nclick { color: var(--warn); background: rgba(245, 200, 107, 0.12); border-color: rgba(245, 200, 107, 0.55); }
.near-pill.harvest .nclick:hover { background: rgba(245, 200, 107, 0.25); }
.pill-enter-active, .pill-leave-active { transition: opacity 0.25s, transform 0.25s; }
.pill-enter-from, .pill-leave-to { opacity: 0; transform: translateX(-50%) translateY(8px); }
@media (max-width: 899px) {
  .near-pill { bottom: auto; top: 108px; max-width: calc(100vw - 20px); overflow: hidden; }
}
</style>
