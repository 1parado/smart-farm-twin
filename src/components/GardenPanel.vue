<script setup>
import { computed, ref } from 'vue'
import { farm, interactPlot, dispatchGardenTask, advancePlot } from '../store/farmStore.js'
import { CROPS, CROP_TYPES } from '../sim/Crop.js'

const selId = ref(1)
const seed = ref('tomato')
const plots = computed(() => farm.snap.garden.plots)
const sel = computed(() => plots.value.find((p) => p.id === selId.value) || plots.value[0])
const statusText = (p) => (p.ripe ? '可采摘' : p.type ? p.stage : p.claimed ? '空地' : '待认领')

function doAct(type) {
  if (!sel.value) return
  if (type === 'plant') interactPlot(sel.value.id, { action: 'plant', seed: seed.value })
  else interactPlot(sel.value.id, { action: type })
}
function dispatch(p) {
  const action = !p.type ? 'plant' : p.weeds ? 'weed' : p.ripe ? 'harvest' : 'water'
  dispatchGardenTask(p.id, action)
}
</script>

<template>
  <section class="panel garden-panel">
    <div class="panel-head">
      共享菜园
      <span class="sub-r">已认领 {{ farm.snap.garden.claimed }}/{{ farm.snap.garden.total }} · 可采 {{ farm.snap.garden.ripeCount }} · 草 {{ farm.snap.garden.weeds }}</span>
    </div>
    <div class="plots">
      <button
        v-for="p in plots"
        :key="p.id"
        class="plot"
        :class="[p.status, { sel: p.id === selId }]"
        :title="`${p.id}号地 · ${statusText(p)} · 含水 ${p.moisture}% · 杂草 ${p.weeds}株`"
        @click="selId = p.id"
      >
        <span class="pt"><b>{{ p.id }}</b><i>{{ p.icon || (p.claimed ? '·' : '?') }}</i></span>
        <span class="ps">{{ statusText(p) }}</span>
        <span class="pm"><i :style="{ width: p.moisture + '%' }"></i></span>
      </button>
    </div>
    <div v-if="sel" class="detail">
      <div class="dline">
        <span class="dname">
          <b>#{{ sel.id }}</b>
          <template v-if="sel.type"><i :style="{ color: sel.color }">{{ sel.icon }} {{ sel.name }} · {{ sel.stage }}</i></template>
          <i v-else>{{ sel.claimed ? '空地' : '待认领' }}</i>
        </span>
        <span class="dmeta">💧{{ sel.moisture }}%<template v-if="sel.weeds"> · 🌿{{ sel.weeds }}</template><template v-if="sel.ripe"> · ✅</template></span>
      </div>
      <div class="dbar"><i :style="{ width: (sel.g * 100) + '%', background: sel.ripe ? 'var(--warn)' : (sel.color || '#5d6b77') }"></i></div>
      <div v-if="sel.claimed" class="dact">
        <template v-if="!sel.type">
          <select v-model="seed" class="seed-sel" aria-label="选择种子">
            <option v-for="t in CROP_TYPES" :key="t" :value="t">{{ CROPS[t].icon }} {{ CROPS[t].name }}</option>
          </select>
          <button class="pbtn primary" @click="doAct('plant')">🌱 播种</button>
        </template>
        <template v-else>
          <button v-if="sel.weeds" class="pbtn" @click="doAct('weed')">🌿 除草</button>
          <button v-if="sel.ripe" class="pbtn primary" @click="doAct('harvest')">🧺 采摘</button>
          <button v-if="!sel.ripe" class="pbtn" @click="advancePlot(sel.id, 0.2)">⚡ 催长</button>
          <button class="pbtn" @click="doAct('water')">💧 浇水</button>
        </template>
        <button class="pbtn ghost" title="派园丁执行当前主操作" @click="dispatch(sel)">派园丁</button>
      </div>
      <div v-else class="free-tip">待认领地块 · 暂不可操作</div>
    </div>
  </section>
</template>

<style scoped>
.garden-panel { display: flex; flex-direction: column; }
.plots {
  flex: 1; min-height: 0;
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-template-rows: repeat(4, minmax(0, 1fr));
  gap: 4px;
}
.plot {
  min-width: 0; min-height: 0; cursor: pointer; text-align: left;
  display: flex; flex-direction: column; justify-content: center; gap: 1px;
  padding: 2px 5px; border-radius: 6px;
  background: rgba(143, 180, 217, 0.06); border: 1px solid rgba(143, 180, 217, 0.16);
  transition: all 0.15s; font-family: inherit;
}
.plot:hover { border-color: rgba(75, 227, 180, 0.5); background: rgba(75, 227, 180, 0.08); }
.plot.sel { border-color: var(--accent); background: rgba(75, 227, 180, 0.13); box-shadow: 0 0 0 1px rgba(75, 227, 180, 0.25); }
.plot.ripe { border-color: rgba(245, 200, 107, 0.6); background: rgba(245, 200, 107, 0.1); }
.plot.ripe.sel { border-color: var(--warn); box-shadow: 0 0 0 1px rgba(245, 200, 107, 0.3); }
.plot.free { opacity: 0.45; }
.pt { display: flex; justify-content: space-between; align-items: center; font-size: 10px; line-height: 1.1; }
.pt b { color: var(--text); font-variant-numeric: tabular-nums; }
.pt i { font-style: normal; font-size: 11px; }
.ps { font-size: 9px; color: var(--text2); line-height: 1.15; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.plot.ripe .ps { color: var(--warn); }
.plot.growing .ps { color: #a9d8c4; }
.pm { height: 2px; border-radius: 1px; background: rgba(255, 255, 255, 0.12); overflow: hidden; }
.pm i { display: block; height: 100%; background: var(--series2); }
.detail { margin-top: 6px; padding-top: 5px; border-top: 1px solid rgba(143, 180, 217, 0.14); display: flex; flex-direction: column; gap: 3px; }
.dline { display: flex; align-items: baseline; justify-content: space-between; gap: 6px; font-size: 11px; white-space: nowrap; overflow: hidden; }
.dname { display: flex; align-items: baseline; gap: 4px; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.dname b { color: var(--accent); font-variant-numeric: tabular-nums; }
.dname i { font-style: normal; color: var(--text); font-weight: 600; overflow: hidden; text-overflow: ellipsis; }
.dmeta { font-size: 10px; color: var(--text2); flex: none; }
.dbar { height: 3px; border-radius: 2px; background: rgba(143, 180, 217, 0.16); overflow: hidden; }
.dbar i { display: block; height: 100%; border-radius: 2px; transition: width 0.2s linear; }
.dact { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; margin-top: 1px; }
.seed-sel {
  font-size: 10px; padding: 3px 3px; border-radius: 5px; cursor: pointer;
  color: var(--text); background: rgba(143, 180, 217, 0.12); border: 1px solid rgba(143, 180, 217, 0.28);
}
.pbtn {
  font-size: 10px; padding: 3px 7px; border-radius: 5px; cursor: pointer; white-space: nowrap;
  color: var(--text); background: rgba(143, 180, 217, 0.12); border: 1px solid rgba(143, 180, 217, 0.28);
  transition: all 0.15s;
}
.pbtn:hover { background: rgba(75, 227, 180, 0.2); border-color: var(--accent); }
.pbtn.primary { color: #06231a; background: var(--accent); border-color: var(--accent); font-weight: 700; }
.pbtn.primary:hover { filter: brightness(1.1); }
.pbtn.ghost { color: var(--series2); background: rgba(84, 165, 230, 0.1); border-color: rgba(84, 165, 230, 0.35); }
.pbtn.ghost:hover { background: rgba(84, 165, 230, 0.22); }
.free-tip { font-size: 10px; color: var(--text2); }
@media (max-width: 1279px) {
  .plot { padding: 1px 4px; }
  .ps { font-size: 8px; }
  .pbtn, .seed-sel { font-size: 9px; padding: 2px 5px; }
  .dline { font-size: 10px; }
  .detail { margin-top: 4px; padding-top: 4px; }
}
</style>
