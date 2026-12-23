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
  position: absolute; right: 20px; top: 164px; width: 280px; z-index: 16;
  max-height: calc(100vh - 164px - var(--dock-h) - 16px);
  display: flex; flex-direction: column;
  background: linear-gradient(180deg, rgba(13, 34, 40, 0.86), rgba(7, 19, 24, 0.9));
  border: 1px solid var(--border); border-radius: var(--radius);
  backdrop-filter: blur(10px); overflow: hidden;
  box-shadow: var(--shadow);
  transition: top 0.3s ease, max-height 0.3s ease;
}
.log.lowered { top: 300px; max-height: calc(100vh - 300px - var(--dock-h) - 16px); }
.lhead { display: flex; justify-content: space-between; align-items: center; padding: 9px 14px; font-size: 13px; font-weight: 700; color: var(--text); border-bottom: 1px solid var(--border); }
.cnt { font-size: 11px; color: var(--accent); background: rgba(75, 227, 180, 0.14); padding: 1px 8px; border-radius: 10px; }
@media (max-width: 1279px) {
  .log { right: 12px; top: 150px; width: 236px; max-height: calc(100vh - 150px - var(--dock-h) - 12px); }
  .log.lowered { top: 286px; max-height: calc(100vh - 286px - var(--dock-h) - 12px); }
}
</style>
