<script setup>
import { computed } from 'vue'
import { farm, cycleManual, resetView, dispatchWeeding, harvestAllCrops } from '../store/farmStore.js'

const DEVICE_SETS = {
  greenhouse: [
    { key: 'lights', label: '补光灯', icon: '💡', on: () => farm.snap.gh.lightsOn },
    { key: 'fans', label: '风机', icon: '🌀', on: () => farm.snap.gh.fansOn },
    { key: 'spray', label: '喷淋', icon: '💧', on: () => farm.snap.gh.irrigating },
    { key: 'shade', label: '遮阳', icon: '🁍', on: () => farm.snap.gh.shadeDeploy > 0.5 },
    { key: 'vent', label: '天窗', icon: '🪟', on: () => farm.snap.gh.ventMode === 'open' }
  ],
  garden: [
    { key: 'gardenSpray', label: '喷灌', icon: '💦', on: () => farm.snap.garden.sprinklersOn },
    { key: 'bugs', label: '灭虫灯', icon: '🪲', on: () => farm.snap.garden.bugsOn }
  ]
}

const props = defineProps({
  // 不传则跟随当前场景视角；移动端可显式传入多组
  views: { type: Array, default: null }
})

const devices = computed(() => (props.views || [farm.view]).flatMap((v) => DEVICE_SETS[v] || []))
const showWeeding = computed(() => (props.views || [farm.view]).includes('garden'))
const showHarvest = computed(() => (props.views || [farm.view]).includes('greenhouse'))
const ripeRows = computed(() => farm.snap.gh.rows.filter((r) => r.ripe).length)
</script>

<template>
  <div class="dev-controls">
    <button class="dc reset" @click="resetView">⟲ 视角复位</button>
    <button
      v-for="d in devices"
      :key="d.key"
      class="dc"
      :class="{ active: d.on(), manual: farm.snap.manual[d.key] !== null }"
      @click="cycleManual(d.key, d.on())"
    >
      <span class="di">{{ d.icon }}</span>{{ d.label }}
      <span class="st">{{ farm.snap.manual[d.key] === null ? '自动' : (farm.snap.manual[d.key] ? '强制开' : '强制关') }}</span>
    </button>
    <button v-if="showHarvest" class="dc action harvest" :disabled="!ripeRows" :title="ripeRows ? `采摘 ${ripeRows} 行成熟作物并换茬补苗` : '暂无成熟待采收的作物'" @click="harvestAllCrops">
      🧺 一键采摘<span v-if="ripeRows" class="cnt">{{ ripeRows }}</span>
    </button>
    <button v-if="showWeeding" class="dc action" @click="dispatchWeeding">🌿 派园丁除草</button>
    <span class="wk"><i class="wdot" :class="farm.snap.worker.state"></i>园丁：{{ farm.snap.worker.task || '园区环线巡逻' }}</span>
  </div>
</template>

<style scoped>
.dev-controls { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.dc {
  font-size: 12px; padding: 6px 12px; border-radius: 6px; cursor: pointer;
  color: var(--text); background: rgba(143, 180, 217, 0.08); border: 1px solid rgba(143, 180, 217, 0.25);
  display: flex; align-items: center; gap: 6px;
}
.dc:hover { background: rgba(143, 180, 217, 0.18); }
.dc.active { color: #06231a; background: var(--accent); border-color: var(--accent); font-weight: 700; }
.dc.manual { box-shadow: 0 0 0 1px var(--warn); }
.dc.action { color: var(--series2); border-color: rgba(84, 165, 230, 0.5); }
.dc.action:hover:not(:disabled) { background: rgba(84, 165, 230, 0.2); }
.dc.action.harvest { color: #06231a; background: var(--accent); border-color: var(--accent); font-weight: 700; }
.dc.action.harvest:hover:not(:disabled) { background: var(--accent); filter: brightness(1.1); }
.dc:disabled { opacity: 0.38; cursor: not-allowed; }
.dc .cnt {
  font-size: 9px; min-width: 15px; padding: 0 4px; border-radius: 8px; line-height: 14px; text-align: center;
  background: rgba(0, 0, 0, 0.28); color: inherit;
}
.di { font-size: 13px; }
.st { font-size: 9px; padding: 1px 5px; border-radius: 3px; background: rgba(0, 0, 0, 0.25); color: inherit; }
.wk { font-size: 12px; color: var(--text2); display: flex; align-items: center; gap: 6px; }
.wdot { width: 8px; height: 8px; border-radius: 50%; background: #6b7680; }
.wdot.walk { background: var(--series2); animation: blink 1s infinite; }
.wdot.work { background: var(--accent); animation: blink 0.6s infinite; }
@keyframes blink { 50% { opacity: 0.35; } }
</style>
