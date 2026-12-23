<script setup>
import { farm, openDevice } from '../store/farmStore.js'
import { DEVICES } from '../three/world/devices.js'

const dev = () => DEVICES.find((d) => d.id === farm.nearId)
</script>

<template>
  <Transition name="pill">
    <div v-if="farm.patrol && dev() && !farm.modal" class="near-pill">
      <span class="ndot"></span>
      <span class="nicon">{{ dev().icon }}</span>
      <span class="nname">{{ dev().name }}</span>
      <span class="nkey">E</span>
      <span class="nact">{{ dev().readonly ? '查看数据' : '调整参数' }}</span>
      <button class="nclick" @click="openDevice(dev().id)">互动</button>
    </div>
  </Transition>
</template>

<style scoped>
.near-pill {
  position: absolute; bottom: 214px; left: 50%; transform: translateX(-50%); z-index: 18;
  display: flex; align-items: center; gap: 9px; padding: 9px 16px;
  background: rgba(8, 26, 28, 0.92); border: 1px solid rgba(75, 227, 180, 0.55);
  border-radius: 24px; backdrop-filter: blur(8px);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.45), 0 0 14px rgba(75, 227, 180, 0.15);
  font-size: 13px; color: var(--text);
}
.ndot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 8px var(--accent); animation: nb 1.2s infinite; }
@keyframes nb { 50% { opacity: 0.3; } }
.nicon { font-size: 15px; }
.nname { font-weight: 700; letter-spacing: 1px; }
.nkey {
  font-size: 11px; font-weight: 700; color: #06231a; background: var(--accent);
  border-radius: 4px; padding: 2px 7px; box-shadow: 0 2px 0 rgba(0, 0, 0, 0.3);
}
.nact { color: var(--text2); font-size: 12px; }
.nsub { font-size: 11px; color: var(--text2); }
.nclick {
  margin-left: 4px; font-size: 12px; padding: 4px 12px; border-radius: 14px; cursor: pointer;
  color: var(--accent); background: rgba(75, 227, 180, 0.12); border: 1px solid rgba(75, 227, 180, 0.5);
}
.nclick:hover { background: rgba(75, 227, 180, 0.25); }
.pill-enter-active, .pill-leave-active { transition: opacity 0.25s, transform 0.25s; }
.pill-enter-from, .pill-leave-to { opacity: 0; transform: translateX(-50%) translateY(8px); }
</style>
