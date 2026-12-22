<script setup>
import EnvPanel from './EnvPanel.vue'
import GardenPanel from './GardenPanel.vue'
import DevicePanel from './DevicePanel.vue'
import UtilityPanel from './UtilityPanel.vue'
</script>

<template>
  <footer class="dock">
    <EnvPanel />
    <GardenPanel />
    <DevicePanel />
    <UtilityPanel />
  </footer>
</template>

<style scoped>
.dock {
  position: absolute; left: 0; right: 0; bottom: 0; z-index: 16;
  display: grid; grid-template-columns: 1.15fr 1fr 1.1fr 1.05fr; gap: 12px; padding: 12px 22px 16px;
  background: linear-gradient(0deg, rgba(4, 14, 16, 0.92), rgba(4, 14, 16, 0.35) 75%, transparent);
}
@media (max-width: 1279px) {
  .dock { grid-template-columns: repeat(4, 1fr); gap: 8px; padding: 8px 12px 10px; }
}
</style>
