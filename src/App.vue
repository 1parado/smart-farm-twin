<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { FarmScene } from './three/FarmScene.js'
import { farm, bindScene, startPolling, stopPolling } from './store/farmStore.js'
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

const stage = ref(null)
const { mode } = useViewport()
let scene = null

onMounted(() => {
  scene = new FarmScene(stage.value)
  bindScene(scene)
  scene.start()
  startPolling()
})
onBeforeUnmount(() => {
  stopPolling()
  scene && scene.dispose()
})
</script>

<template>
  <div class="app" :class="'mode-' + mode">
    <div ref="stage" class="stage"></div>
    <div class="vignette"></div>

    <template v-if="mode === 'mobile'">
      <MobileHeader />
      <MobileSheet />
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
      <DeviceModal />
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
</style>
