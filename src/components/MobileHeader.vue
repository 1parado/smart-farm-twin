<script setup>
import { farm, setView, togglePause } from '../store/farmStore.js'

const tabs = [
  { key: 'overview', label: '园区总览' },
  { key: 'greenhouse', label: '智慧温室' },
  { key: 'garden', label: '共享菜园' },
  { key: 'factory', label: '植物工厂' }
]
const W = { sunny: '☀', cloudy: '☁', rain: '☂' }
</script>

<template>
  <header class="m-top">
    <div class="row1">
      <div class="brand">
        <svg width="22" height="22" viewBox="0 0 32 32" class="logo">
          <circle cx="16" cy="16" r="14" fill="none" stroke="#4be3b4" stroke-width="1.8" />
          <path d="M16 24c0-6 2-10 7-12-1 6-3 10-7 12zM16 24c0-4-1.5-7-5-8.5.8 4.5 2.2 7 5 8.5z" fill="#4be3b4" />
        </svg>
        <span class="bt">智慧农业 · 数字孪生</span>
      </div>
      <div class="meta">
        <span class="wx">{{ W[farm.snap.weather] }} {{ farm.snap.env.temp.toFixed(0) }}°C</span>
        <span class="clk">{{ farm.snap.clock }}<i>{{ farm.snap.dayStr }}</i></span>
        <button class="pp" @click="togglePause">{{ farm.snap.paused ? '▶' : '⏸' }}</button>
      </div>
    </div>
    <nav class="m-tabs">
      <button v-for="t in tabs" :key="t.key" :class="{ on: farm.view === t.key }" @click="setView(t.key)">
        {{ t.label }}
      </button>
    </nav>
  </header>
</template>

<style scoped>
.m-top {
  position: absolute; top: 0; left: 0; right: 0; z-index: 30;
  padding: calc(6px + env(safe-area-inset-top)) 12px 8px;
  background: linear-gradient(180deg, rgba(4, 14, 16, 0.92), rgba(4, 14, 16, 0.55) 78%, transparent);
}
.row1 { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.brand { display: flex; align-items: center; gap: 7px; min-width: 0; }
.logo { filter: drop-shadow(0 0 5px rgba(75, 227, 180, 0.5)); flex: none; }
.bt { font-size: 14px; font-weight: 700; letter-spacing: 1px; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.meta { display: flex; align-items: center; gap: 10px; flex: none; }
.wx { font-size: 12px; color: var(--text); }
.clk { font-size: 15px; font-weight: 700; color: var(--text); font-variant-numeric: tabular-nums; display: flex; align-items: baseline; gap: 5px; }
.clk i { font-size: 10px; font-style: normal; color: var(--text2); font-weight: 400; }
.pp {
  width: 28px; height: 28px; border-radius: 50%; cursor: pointer; font-size: 12px;
  color: var(--accent); background: rgba(75, 227, 180, 0.12); border: 1px solid var(--border);
}
.m-tabs { display: flex; gap: 7px; margin-top: 8px; overflow-x: auto; scrollbar-width: none; }
.m-tabs::-webkit-scrollbar { display: none; }
.m-tabs button {
  flex: none; padding: 5px 14px; font-size: 13px; letter-spacing: 1px; cursor: pointer;
  color: var(--text2); background: var(--bg-panel); border: 1px solid transparent; border-radius: 16px;
}
.m-tabs button.on {
  color: var(--accent); border-color: var(--border);
  background: linear-gradient(180deg, rgba(75, 227, 180, 0.16), rgba(75, 227, 180, 0.05));
}
</style>
