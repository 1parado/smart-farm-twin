<script setup>
import { farm, setSpeed, togglePause } from '../store/farmStore.js'
</script>

<template>
  <div class="timebar">
    <button class="pp" :title="farm.snap.paused ? '继续时间' : '暂停时间'" @click="togglePause">
      {{ farm.snap.paused ? '▶' : '⏸' }}
    </button>
    <div class="speeds">
      <button v-for="s in farm.speeds" :key="s" :class="{ on: farm.snap.speed === s && !farm.snap.paused }" @click="setSpeed(s)">
        {{ farm.speedLabels[s] }}
      </button>
    </div>
    <div class="now">
      仿真时间 <b>{{ farm.snap.dayStr }} {{ farm.snap.clock }}</b>
      <span class="tag" v-if="farm.snap.speed >= 600">≈ 每小时 {{ farm.snap.speed >= 3600 ? '1 秒' : '6 秒' }}</span>
    </div>
    <div class="hint">加速观察：遮阳定时开合 · 补光触发 · 浇水 · 作物 7 天生长周期 · 除草</div>
  </div>
</template>

<style scoped>
.timebar {
  position: absolute; top: 70px; left: 50%; transform: translateX(-50%); z-index: 18;
  display: flex; align-items: center; gap: 10px; padding: 6px 12px;
  background: var(--bg-panel); border: 1px solid var(--border); border-radius: 11px;
  backdrop-filter: blur(10px); box-shadow: var(--shadow);
  max-width: 92vw;
}
.pp {
  width: 30px; height: 30px; border-radius: 50%; cursor: pointer; font-size: 13px;
  color: var(--accent); background: rgba(75, 227, 180, 0.1); border: 1px solid var(--border);
}
.pp:hover { background: rgba(75, 227, 180, 0.22); }
.speeds { display: flex; gap: 4px; }
.speeds button {
  padding: 4px 10px; font-size: 12px; cursor: pointer; border-radius: 5px;
  color: var(--text2); background: transparent; border: 1px solid rgba(143, 180, 217, 0.25);
}
.speeds button.on { color: #06231a; background: var(--accent); border-color: var(--accent); font-weight: 700; }
.now { font-size: 12px; color: var(--text2); }
.now b { color: var(--text); font-variant-numeric: tabular-nums; }
.tag {
  margin-left: 6px; padding: 1px 6px; font-size: 10px; border-radius: 4px;
  color: var(--warn); border: 1px solid rgba(245, 200, 107, 0.4);
}
.hint {
  font-size: 10.5px; color: var(--text2); opacity: 0.78; border-left: 1px solid var(--border); padding-left: 10px;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 320px;
}
@media (max-width: 1600px) {
  .hint { display: none; }
}
@media (max-width: 1279px) {
  .timebar { top: 62px; gap: 8px; padding: 5px 10px; max-width: 94vw; }
  .now { font-size: 11px; }
}
</style>
