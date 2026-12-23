<script setup>
import EnvPanel from './EnvPanel.vue'
import CropPanel from './CropPanel.vue'
import GardenPanel from './GardenPanel.vue'
import UtilityPanel from './UtilityPanel.vue'
</script>

<template>
  <footer class="dock">
    <EnvPanel />
    <CropPanel />
    <GardenPanel />
    <UtilityPanel />
  </footer>
</template>

<style scoped>
.dock {
  position: absolute; left: 0; right: 0; bottom: 0; z-index: 16;
  height: var(--dock-h);
  display: grid; grid-template-columns: 1.12fr 1.16fr 1.18fr 0.94fr; gap: 12px;
  padding: 10px 20px 12px;
  background: linear-gradient(0deg, rgba(4, 14, 16, 0.94) 30%, rgba(4, 14, 16, 0.55) 78%, transparent);
  pointer-events: none;
}
.dock > * { height: 100%; min-width: 0; pointer-events: auto; }
@media (max-width: 1279px) {
  .dock { grid-template-columns: 1.1fr 1.1fr 1.12fr 0.9fr; gap: 8px; padding: 8px 12px 10px; }
}
</style>
