<script setup>
import { farm, ackAlerts } from '../store/farmStore.js'
</script>

<template>
  <aside class="rail">
    <div class="stat">
      <div class="ic green">
        <svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 21c0-7 2-12 8-14-1 7-3 12-8 14zM12 21c0-5-1.5-8.5-5-10 .8 5.5 2 8.5 5 10z" fill="currentColor"/></svg>
      </div>
      <div>
        <div class="lab">今日产量</div>
        <div class="val">{{ farm.snap.stats.todayYield.toLocaleString() }}<span class="unit">kg</span></div>
      </div>
    </div>

    <div class="stat">
      <div class="ic blue">
        <svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </div>
      <div>
        <div class="lab">设备在线率</div>
        <div class="val">{{ farm.snap.stats.onlineRate }}<span class="unit">%</span></div>
      </div>
    </div>

    <div class="stat" :class="{ alert: farm.snap.stats.alerts > 0 }">
      <div class="ic amber">
        <svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 19a2 2 0 0 0 4 0" stroke="currentColor" stroke-width="2"/></svg>
      </div>
      <div>
        <div class="lab">待确认告警</div>
        <div class="val">
          {{ farm.snap.stats.alerts }}<span class="unit">条</span>
          <button v-if="farm.snap.stats.alerts" class="ack" @click="ackAlerts">确认</button>
        </div>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.rail {
  position: absolute; left: 20px; top: 164px; z-index: 16;
  display: flex; flex-direction: column; gap: 12px;
  padding: 12px 14px; border-radius: var(--radius);
  background: linear-gradient(180deg, rgba(13, 34, 40, 0.82), rgba(7, 19, 24, 0.88));
  border: 1px solid var(--border);
  backdrop-filter: blur(10px);
  box-shadow: var(--shadow);
}
.stat { display: flex; align-items: center; gap: 10px; position: relative; }
.ic {
  width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; flex: none;
  border: 1px solid var(--border); background: rgba(75, 227, 180, 0.06);
}
.ic.green { color: var(--accent); }
.ic.blue { color: var(--series2); }
.ic.amber { color: var(--warn); }
.lab { font-size: 11px; color: var(--text2); margin-bottom: 2px; }
.val { font-size: 20px; font-weight: 700; color: var(--text); line-height: 1; font-variant-numeric: tabular-nums; }
.unit { font-size: 11px; color: var(--text2); margin-left: 3px; font-weight: 400; }
.stat.alert .val { color: var(--warn); }
.ack {
  margin-left: 8px; vertical-align: middle;
  font-size: 11px; padding: 2px 9px; border-radius: 5px; cursor: pointer;
  color: var(--warn); background: rgba(245, 200, 107, 0.12); border: 1px solid rgba(245, 200, 107, 0.4);
}
.ack:hover { background: rgba(245, 200, 107, 0.24); }
@media (max-width: 1279px) {
  .rail { left: 12px; top: 150px; gap: 8px; padding: 9px 10px; }
  .ic { width: 28px; height: 28px; }
  .ic svg { width: 16px; height: 16px; }
  .val { font-size: 17px; }
  .lab { font-size: 10px; }
}
</style>
