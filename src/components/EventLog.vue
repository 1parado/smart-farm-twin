<script setup>
import { farm } from '../store/farmStore.js'
import EventPanel from './EventPanel.vue'
</script>

<template>
  <aside class="log" :class="{ lowered: farm.video }">
    <div class="lhead">
      <span>智能联动事件</span>
      <span class="cnt">{{ farm.snap.events.length }}</span>
    </div>
    <EventPanel />
  </aside>
</template>

<style scoped>
.log {
  position: absolute; right: 22px; top: 150px; width: 268px; max-height: 46vh; z-index: 16;
  display: flex; flex-direction: column;
  background: var(--bg-panel); border: 1px solid var(--border); border-radius: 10px;
  backdrop-filter: blur(6px); overflow: hidden;
  transition: top 0.3s ease;
}
.log.lowered { top: 320px; }
.lhead { display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; font-size: 13px; font-weight: 700; color: var(--text); border-bottom: 1px solid var(--border); }
.cnt { font-size: 11px; color: var(--accent); background: rgba(75, 227, 180, 0.14); padding: 1px 8px; border-radius: 10px; }
@media (max-width: 1279px) {
  .log { right: 14px; top: 138px; width: 228px; max-height: 38vh; }
  .log.lowered { top: 300px; }
}
</style>
