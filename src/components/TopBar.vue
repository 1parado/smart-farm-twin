<script setup>
import { farm, setView, togglePanels } from '../store/farmStore.js'
const tabs = [
  { key: 'overview', label: '园区总览' },
  { key: 'greenhouse', label: '智慧温室' },
  { key: 'garden', label: '共享菜园' }
]
const W = { sunny: '☀', cloudy: '☁', rain: '☂' }
const WN = { sunny: '晴', cloudy: '多云', rain: '降雨' }
</script>

<template>
  <header class="topbar">
    <div class="brand">
      <svg width="30" height="30" viewBox="0 0 32 32" class="logo">
        <circle cx="16" cy="16" r="14" fill="none" stroke="#4be3b4" stroke-width="1.6" />
        <path d="M16 24c0-6 2-10 7-12-1 6-3 10-7 12zM16 24c0-4-1.5-7-5-8.5.8 4.5 2.2 7 5 8.5z" fill="#4be3b4" />
      </svg>
      <div>
        <div class="title">智慧农业 · 数字孪生</div>
        <div class="sub">SMART AGRICULTURE DIGITAL TWIN</div>
      </div>
    </div>

    <nav class="tabs">
      <button v-for="t in tabs" :key="t.key" :class="{ on: farm.view === t.key }" @click="setView(t.key)">
        {{ t.label }}
      </button>
    </nav>

    <div class="right">
      <button v-if="!farm.panelsHidden" class="panel-toggle" title="隐藏数据卡片（快捷键 H）" @click="togglePanels">▢ 隐藏卡片</button>
      <span class="wx">{{ W[farm.snap.weather] }} {{ farm.snap.env.temp.toFixed(1) }}°C {{ WN[farm.snap.weather] }}</span>
      <div class="clock">
        <div class="time">{{ farm.snap.clock }}</div>
        <div class="date">{{ farm.snap.dayStr }}</div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.topbar {
  position: absolute; top: 0; left: 0; right: 0; height: 60px; z-index: 20;
  display: flex; align-items: center; justify-content: space-between; padding: 0 22px;
  background: linear-gradient(180deg, rgba(4, 14, 16, 0.92), rgba(4, 14, 16, 0.55) 62%, transparent);
  border-bottom: 1px solid rgba(75, 227, 180, 0.08);
}
.brand { display: flex; align-items: center; gap: 10px; }
.logo { filter: drop-shadow(0 0 6px rgba(75, 227, 180, 0.5)); }
.title { font-size: 19px; font-weight: 700; letter-spacing: 2px; color: var(--text); }
.sub { font-size: 9px; letter-spacing: 2.5px; color: var(--text2); margin-top: 2px; }
.tabs { display: flex; gap: 8px; }
.tabs button {
  padding: 7px 20px; font-size: 14px; letter-spacing: 1px; cursor: pointer;
  color: var(--text2); background: transparent; border: 1px solid transparent; border-radius: 6px;
  transition: all 0.25s;
}
.tabs button:hover { color: var(--text); }
.tabs button.on {
  color: var(--accent); border-color: var(--border);
  background: linear-gradient(180deg, rgba(75, 227, 180, 0.14), rgba(75, 227, 180, 0.04));
  box-shadow: 0 0 14px rgba(75, 227, 180, 0.18) inset;
}
.right { display: flex; align-items: center; gap: 18px; }
.panel-toggle {
  font-size: 12px; padding: 6px 12px; border-radius: 6px; cursor: pointer;
  color: var(--text2); background: rgba(143, 180, 217, 0.08); border: 1px solid var(--border);
}
.panel-toggle:hover, .panel-toggle.on { color: var(--accent); border-color: var(--accent); background: rgba(75, 227, 180, 0.12); }
.wx { font-size: 14px; color: var(--text); }
.clock { text-align: right; }
.clock .time { font-size: 20px; font-weight: 700; color: var(--text); font-variant-numeric: tabular-nums; }
.clock .date { font-size: 11px; color: var(--text2); }
@media (max-width: 1279px) {
  .topbar { height: 56px; padding: 0 14px; }
  .title { font-size: 16px; letter-spacing: 1px; }
  .sub { display: none; }
  .tabs { gap: 4px; }
  .tabs button { padding: 6px 12px; font-size: 13px; }
  .right { gap: 10px; }
  .panel-toggle { padding: 5px 8px; font-size: 11px; }
  .wx { font-size: 12px; }
  .clock .time { font-size: 17px; }
}
</style>
