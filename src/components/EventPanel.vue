<script setup>
import { farm } from '../store/farmStore.js'
</script>

<template>
  <div class="events">
    <div v-for="(e, i) in farm.snap.events" :key="i" class="item" :class="e.level">
      <span class="t">{{ e.t }}</span>
      <span class="m">{{ e.text }}</span>
    </div>
  </div>
</template>

<style scoped>
.events { overflow-y: auto; padding: 6px 0; }
.events::-webkit-scrollbar { width: 5px; }
.events::-webkit-scrollbar-thumb { background: rgba(75, 227, 180, 0.3); border-radius: 3px; }
.item { display: flex; gap: 8px; padding: 5px 14px; font-size: 11.5px; line-height: 1.5; border-left: 2px solid transparent; }
.item .t { color: var(--text2); font-variant-numeric: tabular-nums; white-space: nowrap; }
.item .m { color: var(--text); }
.item.info { border-left-color: var(--series2); }
.item.warn { border-left-color: var(--warn); background: rgba(245, 200, 107, 0.06); }
.item.warn .m { color: var(--warn); }
.item.ok { border-left-color: var(--accent); }
.item.ok .m { color: var(--accent); }
</style>
