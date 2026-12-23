<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { FarmScene } from './three/FarmScene.js'
import { farm, bindScene, startPolling, stopPolling, togglePanels } from './store/farmStore.js'
import { useViewport } from './composables/useViewport.js'
import TopBar from './components/TopBar.vue'
import TimeControl from './components/TimeControl.vue'
import StatRail from './components/StatRail.vue'
import BottomBar from './components/BottomBar.vue'
import EventLog from './components/EventLog.vue'
import ViewToolbar from './components/ViewToolbar.vue'
import VideoPanel from './components/VideoPanel.vue'
import NearHintPill from './components/NearHintPill.vue'
import DeviceModal from './components/DeviceModal.vue'
import MobileHeader from './components/MobileHeader.vue'
import MobileSheet from './components/MobileSheet.vue'
import GardenHud from './components/GardenHud.vue'

const stage = ref(null)
const { mode } = useViewport()
let scene = null

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  scene = new FarmScene(stage.value)
  bindScene(scene)
  scene.start()
  startPolling()
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  stopPolling()
  scene && scene.dispose()
})
function onKeydown(e) {
  if (e.key !== 'h' && e.key !== 'H') return
  if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return
  togglePanels()
}
</script>

<template>
  <div class="app" :class="{ 'mode-mobile': mode === 'mobile', 'panels-hidden': farm.panelsHidden, 'patrol-mode': farm.patrol }">
    <div ref="stage" class="stage"></div>
    <div class="vignette"></div>

    <template v-if="mode === 'mobile'">
      <MobileHeader />
      <MobileSheet />
      <GardenHud />
    </template>
    <template v-if="mode === 'mobile'">
      <button v-if="farm.panelsHidden" class="restore-tip" @click="togglePanels">▣ 显示卡片 · H</button>
    </template>
    <template v-else>
      <TopBar />
      <TimeControl />
      <StatRail />
      <EventLog />
      <VideoPanel v-if="farm.video" />
      <ViewToolbar />
      <BottomBar />
      <NearHintPill />
      <GardenHud />
      <DeviceModal />
      <button v-if="farm.panelsHidden" class="restore-tip" @click="togglePanels">▣ 显示卡片 · H</button>
    </template>
  </div>
</template>

<style scoped>
.app { position: fixed; inset: 0; overflow: hidden; background: #06141a; }
.stage { position: absolute; inset: 0; }
.vignette {
  position: absolute; inset: 0; pointer-events: none; z-index: 10;
  background: radial-gradient(ellipse at center, transparent 55%, rgba(3, 10, 12, 0.55) 100%);
}
.mode-mobile .vignette { display: none; }
.panels-hidden :deep(.dock),
.panels-hidden :deep(.rail),
.panels-hidden :deep(.log),
.panels-hidden :deep(.timebar),
.panels-hidden :deep(.chips-top),
.panels-hidden :deep(.toolbar),
.panels-hidden :deep(.worker-pill),
.panels-hidden :deep(.garden-hud),
.panels-hidden :deep(.cam) { display: none; }
/* 巡园模式：隐藏底部数据面板，改用园丁操作台，避免遮挡 3D 场景 */
.patrol-mode :deep(.dock),
.patrol-mode :deep(.toolbar),
.patrol-mode :deep(.worker-pill) { display: none; }
.restore-tip {
  position: absolute; top: 16px; right: 22px; z-index: 40;
  padding: 7px 14px; border-radius: 7px; cursor: pointer; font-size: 12px;
  color: var(--accent); background: var(--bg-panel); border: 1px solid var(--accent);
  backdrop-filter: blur(6px);
}
.mode-mobile .restore-tip { top: calc(8px + env(safe-area-inset-top)); right: 12px; }
</style>
