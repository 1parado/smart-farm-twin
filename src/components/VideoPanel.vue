<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { farm, setSurCam, bindSurveillance, unbindSurveillance } from '../store/farmStore.js'

const cams = [
  { id: '01', name: '温室正面' },
  { id: '02', name: '田间监控' }
]
const canvas = ref(null)
const camName = computed(() => cams.find((c) => c.id === farm.surCam)?.name || '')

defineProps({ fluid: { type: Boolean, default: false } })

onMounted(() => bindSurveillance(canvas.value))
onBeforeUnmount(() => unbindSurveillance())
</script>

<template>
  <div class="cam" :class="{ fluid }">
    <div class="tabs">
      <button v-for="c in cams" :key="c.id" :class="{ on: farm.surCam === c.id }" @click="setSurCam(c.id)">
        {{ c.id }} {{ c.name }}
      </button>
    </div>
    <div class="feed">
      <canvas ref="canvas" class="live"></canvas>
      <div class="scan"></div>
      <div class="noise"></div>
      <span class="rec"><i></i>LIVE</span>
      <span class="cname">CAM {{ farm.surCam }} · {{ camName }}</span>
      <span class="sig">▮▮▮▯</span>
      <span class="ts">{{ farm.snap.dayStr }} {{ farm.snap.clock }}</span>
      <div class="crosshair"></div>
    </div>
    <div class="foot"><span>接入直播</span><span>录像</span><span>标定</span><span>设置</span></div>
  </div>
</template>

<style scoped>
.cam {
  position: absolute; right: 20px; top: 76px; width: 280px; z-index: 17;
  background: linear-gradient(180deg, rgba(13, 34, 40, 0.9), rgba(7, 19, 24, 0.92));
  border: 1px solid var(--border); border-radius: var(--radius);
  backdrop-filter: blur(10px); overflow: hidden; box-shadow: var(--shadow);
}
.tabs { display: flex; }
.tabs button { flex: 1; font-size: 12px; padding: 8px; cursor: pointer; color: var(--text2); background: transparent; border: none; border-bottom: 2px solid transparent; }
.tabs button.on { color: var(--accent); border-bottom-color: var(--accent); }
.feed { position: relative; height: 150px; background: #05131a; overflow: hidden; }
.live { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.scan { position: absolute; left: 0; right: 0; height: 26px; background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.05), transparent); animation: scan 5s linear infinite; pointer-events: none; }
.noise {
  position: absolute; inset: 0; pointer-events: none; opacity: 0.05; mix-blend-mode: screen;
  background-image: repeating-linear-gradient(0deg, rgba(255,255,255,0.5) 0 1px, transparent 1px 3px);
  animation: noise 0.4s steps(2) infinite;
}
@keyframes noise { 50% { transform: translateY(-2px); } }
.rec { position: absolute; top: 7px; left: 10px; font-size: 11px; color: #ff7a6b; display: flex; align-items: center; gap: 5px; letter-spacing: 1px; }
.rec i { width: 7px; height: 7px; border-radius: 50%; background: #ff7a6b; animation: blink 1.2s infinite; }
.cname { position: absolute; top: 7px; right: 10px; font-size: 10px; color: rgba(255,255,255,0.85); text-shadow: 0 1px 2px #000; }
.sig { position: absolute; bottom: 8px; left: 10px; font-size: 10px; color: var(--accent); text-shadow: 0 1px 2px #000; }
.ts { position: absolute; bottom: 8px; right: 10px; font-size: 11px; color: #fff; font-variant-numeric: tabular-nums; text-shadow: 0 1px 2px #000; }
.crosshair { position: absolute; inset: 12px; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 4px; pointer-events: none; }
.foot { display: flex; justify-content: space-around; padding: 8px; font-size: 11px; color: var(--text2); border-top: 1px solid var(--border); }
.foot span { cursor: pointer; }
.foot span:hover { color: var(--accent); }
@keyframes scan { from { top: -26px; } to { top: 150px; } }
@keyframes blink { 50% { opacity: 0.3; } }

.cam.fluid { position: static; width: 100%; border: none; border-radius: 8px; backdrop-filter: none; }
.cam.fluid .feed { height: auto; aspect-ratio: 16 / 9; }
@media (max-width: 1279px) {
  .cam { right: 12px; top: 70px; width: 236px; }
  .feed { height: 126px; }
}
</style>
