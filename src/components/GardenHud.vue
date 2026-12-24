<script setup>
import { computed, ref } from 'vue'
import {
  farm, interactPlot, advancePlot, walkToPlot, teleportToGarden, togglePatrol, setSpeed, togglePause,
  harvestAllCrops, harvestRow, advanceRow, walkToRow, teleportToGreenhouse
} from '../store/farmStore.js'
import { CROPS, CROP_TYPES } from '../sim/Crop.js'

const seed = ref('tomato')
const rows = computed(() => farm.snap.gh.rows || [])
const ripeRows = computed(() => rows.value.filter((r) => r.ripe))

// 当前焦点：最近点击小地图的目标优先，否则取园丁身旁的目标；菜园与温室互斥
const plot = computed(() => {
  if (farm.focusRow && !farm.focusPlot) return null
  const id = farm.focusPlot || farm.nearPlot
  return id ? farm.snap.garden.plots.find((p) => p.id === id) || null : null
})
const near = computed(() => !!plot.value && farm.nearPlot === plot.value.id)

const activeRowNo = computed(() => farm.focusRow || farm.nearRow)
const row = computed(() => {
  if (farm.focusPlot && !farm.focusRow) return null
  return activeRowNo.value ? rows.value.find((r) => r.i === activeRowNo.value) || null : null
})
const nearRow = computed(() => !!row.value && farm.nearRow === row.value.i)

const canPlant = computed(() => near.value && plot.value && plot.value.claimed && !plot.value.type)
const canWater = computed(() => near.value && plot.value && plot.value.claimed)
const canWeed = computed(() => near.value && plot.value && plot.value.claimed && plot.value.weeds > 0)
const canHarvest = computed(() => near.value && plot.value && plot.value.claimed && plot.value.ripe)
const canGrow = computed(() => near.value && plot.value && plot.value.claimed && plot.value.type && !plot.value.ripe)
const canRowHarvest = computed(() => nearRow.value && !!row.value && row.value.ripe)
const rowYield = computed(() => {
  if (!row.value) return ''
  const [lo, hi] = CROPS[row.value.type].yieldKg
  return `${lo}–${hi}kg`
})

function act(type) {
  if (!plot.value) return
  if (type === 'plant') interactPlot(plot.value.id, { action: 'plant', seed: seed.value })
  else interactPlot(plot.value.id, { action: type })
}
</script>

<template>
  <section v-if="farm.patrol" class="garden-hud">
    <div class="gh-left">
      <div class="gh-title">
        <span class="wdot" :class="farm.snap.worker.state"></span>
        <span>园丁巡园</span>
        <span class="gh-pos">
          {{ plot ? (near ? `#${plot.id} 号地块旁` : `前往 #${plot.id} 号地块…`)
            : row ? (nearRow ? `温室第 ${row.i} 行旁` : `前往温室第 ${row.i} 行…`) : '自由行动' }}
        </span>
      </div>
      <div class="gh-map-wrap">
        <div class="mini-cap">
          <span>智慧温室栽培行</span>
          <b v-if="ripeRows.length">待采 {{ ripeRows.length }}</b>
        </div>
        <div class="row-map">
          <button
            v-for="r in rows"
            :key="r.i"
            class="row-cell"
            :class="{ ripe: r.ripe, on: r.i === activeRowNo, here: r.i === farm.nearRow }"
            :title="`第 ${r.i} 行 · ${r.name} · ${r.stage} ${Math.round(r.g * 100)}%${r.ripe ? ' · 可采摘' : ''}`"
            @click="walkToRow(r.i)"
          >
            <i>{{ r.i }}</i><span>{{ r.icon }}</span>
          </button>
        </div>
        <div class="mini-cap"><span>共享菜园地块</span></div>
        <div class="gh-map">
          <button
            v-for="p in farm.snap.garden.plots"
            :key="p.id"
            class="map-cell"
            :class="[p.status, { on: p.id === (farm.focusPlot || farm.nearPlot), here: p.id === farm.nearPlot }]"
            :title="`${p.id}号地 · ${p.name || (p.claimed ? '空地' : '待认领')} · 含水${p.moisture}%`"
            @click="walkToPlot(p.id)"
          >
            <span>{{ p.icon || p.id }}</span>
          </button>
        </div>
      </div>
      <div class="gh-keys">WASD 移动 · 拖拽转视角 · <b>E</b> 采摘/互动 · 点击小地图前往</div>
    </div>

    <div class="gh-mid">
      <template v-if="plot">
        <div class="plot-head">
          <span class="pid">#{{ plot.id }}</span>
          <span v-if="plot.type" class="pname" :style="{ color: plot.color }">{{ plot.icon }} {{ plot.name }} · {{ plot.stage }}</span>
          <span v-else class="pname">{{ plot.claimed ? '空地 · 等待播种' : '待认领' }}</span>
          <span class="ptag" :class="{ far: !near }">{{ near ? '可操作' : (plot.claimed ? '靠近后可操作' : '待认领') }}</span>
        </div>
        <div class="plot-bars">
          <div class="bar-row">
            <span class="bl">生长</span>
            <div class="bar"><i :style="{ width: (plot.g * 100) + '%', background: plot.ripe ? 'var(--warn)' : (plot.color || '#5d6b77') }"></i></div>
            <b>{{ Math.round(plot.g * 100) }}%</b>
            <em v-if="plot.type">{{ plot.ripe ? '已成熟' : plot.daysLeft.toFixed(1) + ' 天后成熟' }}</em>
          </div>
          <div class="bar-row">
            <span class="bl">含水</span>
            <div class="bar water"><i :style="{ width: plot.moisture + '%' }"></i></div>
            <b>{{ plot.moisture }}%</b>
            <em v-if="plot.weeds" class="weed">🌿 {{ plot.weeds }} 株杂草</em>
          </div>
        </div>
        <div v-if="!plot.type && plot.claimed" class="seed-row">
          <span class="sl">选择种子</span>
          <button v-for="t in CROP_TYPES" :key="t" class="seed-chip" :class="{ on: seed === t }" @click="seed = t">
            {{ CROPS[t].icon }} {{ CROPS[t].name }}
          </button>
        </div>
        <div class="act-row">
          <button class="ab plant" :disabled="!canPlant" @click="act('plant')">🌱 播种</button>
          <button class="ab water" :disabled="!canWater" @click="act('water')">💧 浇水</button>
          <button class="ab weed" :disabled="!canWeed" @click="act('weed')">🌿 除草<template v-if="plot.weeds"> {{ plot.weeds }}</template></button>
          <button class="ab harvest" :disabled="!canHarvest" @click="act('harvest')">🧺 采摘</button>
          <button class="ab grow" :disabled="!canGrow" @click="advancePlot(plot.id, 0.2)">⚡ 催长 +20%</button>
        </div>
      </template>

      <template v-else-if="row">
        <div class="plot-head">
          <span class="pid">第 {{ row.i }} 行</span>
          <span class="pname" :style="{ color: row.color }">{{ row.icon }} {{ row.name }} · {{ row.stage }}</span>
          <span class="ptag" :class="{ far: !nearRow || !row.ripe }">{{ row.ripe ? (nearRow ? '可采摘' : '靠近后可采摘') : '生长中' }}</span>
        </div>
        <div class="plot-bars">
          <div class="bar-row">
            <span class="bl">生长</span>
            <div class="bar"><i :style="{ width: (row.g * 100) + '%', background: row.ripe ? 'var(--warn)' : row.color }"></i></div>
            <b>{{ Math.round(row.g * 100) }}%</b>
            <em>{{ row.ripe ? '已成熟 · 按 E 采摘并换茬补苗' : row.daysLeft.toFixed(1) + ' 天后成熟' }}</em>
          </div>
          <div class="bar-row">
            <span class="bl">轮作</span>
            <div class="cycle-line">周期 {{ row.cycleDays }} 天 · 单茬 {{ rowYield }} · 已采 {{ row.harvests }} 茬 · 换茬轮作 番茄→黄瓜→生菜</div>
          </div>
        </div>
        <div class="act-row">
          <button class="ab harvest" :disabled="!canRowHarvest" @click="harvestRow(row.i)">🧺 采摘 <kbd>E</kbd></button>
          <button class="ab grow" :disabled="row.ripe" @click="advanceRow(row.i, 0.2)">⚡ 催长 +20%</button>
          <button class="ab harvest all" :disabled="!ripeRows.length" @click="harvestAllCrops()">🧺 一键采摘<template v-if="ripeRows.length"> {{ ripeRows.length }}</template></button>
        </div>
      </template>

      <div v-else class="gh-empty">
        靠近菜园地块或温室栽培行，或点击左侧小地图让园丁自动前往。温室作物成熟后按 <b>E</b> 采摘，也可用「一键采摘」采收全部成熟行并换茬补苗。
      </div>
    </div>

    <div class="gh-right">
      <div class="speed-row">
        <button class="sp pp" :title="farm.snap.paused ? '继续时间' : '暂停时间'" @click="togglePause">{{ farm.snap.paused ? '▶' : '⏸' }}</button>
        <button v-for="s in farm.speeds" :key="s" class="sp" :class="{ on: farm.snap.speed === s && !farm.snap.paused }" @click="setSpeed(s)">{{ farm.speedLabels[s] }}</button>
      </div>
      <button class="gh-btn" @click="teleportToGreenhouse">📍 前往温室{{ ripeRows.length ? ' · 采摘' : '' }}</button>
      <button class="gh-btn" @click="teleportToGarden">📍 前往菜园</button>
      <button class="gh-btn harvest" :disabled="!ripeRows.length" @click="harvestAllCrops()">🧺 一键采摘{{ ripeRows.length ? ' ' + ripeRows.length : '' }}</button>
      <button class="gh-btn exit" @click="togglePatrol">✕ 退出巡园</button>
    </div>
  </section>
</template>

<style scoped>
.garden-hud {
  position: absolute; left: 50%; bottom: 14px; transform: translateX(-50%);
  width: min(1180px, calc(100vw - 36px)); z-index: 24;
  display: grid; grid-template-columns: 208px 1fr 176px; gap: 14px;
  padding: 10px 14px;
  background: linear-gradient(180deg, rgba(11, 32, 36, 0.94), rgba(6, 19, 23, 0.96));
  border: 1px solid rgba(75, 227, 180, 0.42);
  border-radius: 14px;
  backdrop-filter: blur(12px);
  box-shadow: 0 14px 44px rgba(0, 0, 0, 0.55), 0 0 22px rgba(75, 227, 180, 0.1);
}
.gh-left { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.gh-title { display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; color: var(--text); white-space: nowrap; }
.gh-pos { margin-left: auto; font-size: 10px; font-weight: 400; color: var(--accent); }
.wdot { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 6px var(--accent); }
.wdot.walk { background: var(--series2); animation: blink 1s infinite; }
@keyframes blink { 50% { opacity: 0.35; } }
.gh-map-wrap { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.mini-cap { display: flex; justify-content: space-between; align-items: baseline; font-size: 9px; color: var(--text2); line-height: 1.2; }
.mini-cap b { color: var(--warn); font-weight: 700; }
.row-map { display: grid; grid-template-columns: repeat(6, 1fr); gap: 3px; }
.row-cell {
  position: relative; height: 23px; padding: 0; border-radius: 5px; cursor: pointer;
  display: flex; align-items: center; justify-content: center; gap: 2px;
  color: var(--text2); background: rgba(143, 180, 217, 0.08); border: 1px solid rgba(143, 180, 217, 0.18);
  transition: all 0.15s;
}
.row-cell i { font-style: normal; font-size: 8px; opacity: 0.75; font-variant-numeric: tabular-nums; }
.row-cell span { font-size: 10.5px; line-height: 1; }
.row-cell:hover { border-color: var(--accent); background: rgba(75, 227, 180, 0.14); }
.row-cell.ripe { border-color: rgba(245, 200, 107, 0.75); background: rgba(245, 200, 107, 0.16); box-shadow: 0 0 8px rgba(245, 200, 107, 0.25); }
.row-cell.on { outline: 1px solid var(--accent); box-shadow: 0 0 0 2px rgba(75, 227, 180, 0.22); }
.row-cell.ripe.on { outline-color: var(--warn); box-shadow: 0 0 0 2px rgba(245, 200, 107, 0.25); }
.row-cell.here::after {
  content: ''; position: absolute; right: 2px; top: 2px; width: 5px; height: 5px; border-radius: 50%;
  background: var(--accent); box-shadow: 0 0 6px var(--accent);
}
.gh-map { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3px; }
.map-cell {
  position: relative; height: 23px; border-radius: 5px; cursor: pointer;
  display: grid; place-items: center; font-size: 11px; color: var(--text2);
  background: rgba(143, 180, 217, 0.08); border: 1px solid rgba(143, 180, 217, 0.18);
  transition: all 0.15s;
}
.map-cell:hover { border-color: var(--accent); background: rgba(75, 227, 180, 0.14); }
.map-cell.growing { border-color: rgba(75, 227, 180, 0.34); background: rgba(75, 227, 180, 0.08); color: var(--text); }
.map-cell.ripe { border-color: rgba(245, 200, 107, 0.75); background: rgba(245, 200, 107, 0.16); box-shadow: 0 0 8px rgba(245, 200, 107, 0.25); }
.map-cell.free { opacity: 0.45; }
.map-cell.on { outline: 1px solid var(--accent); box-shadow: 0 0 0 2px rgba(75, 227, 180, 0.22); }
.map-cell.here::after {
  content: ''; position: absolute; right: 2px; top: 2px; width: 5px; height: 5px; border-radius: 50%;
  background: var(--accent); box-shadow: 0 0 6px var(--accent);
}
.gh-keys { font-size: 9.5px; color: var(--text2); line-height: 1.4; }
.gh-keys b { color: var(--accent); }

.gh-mid { display: flex; flex-direction: column; gap: 6px; min-width: 0; justify-content: center; }
.plot-head { display: flex; align-items: baseline; gap: 8px; white-space: nowrap; overflow: hidden; }
.pid { font-size: 15px; font-weight: 800; color: var(--accent); font-variant-numeric: tabular-nums; }
.pname { font-size: 13px; font-weight: 700; color: var(--text); overflow: hidden; text-overflow: ellipsis; }
.ptag { margin-left: auto; font-size: 10px; padding: 1px 8px; border-radius: 10px; color: #06231a; background: var(--accent); font-weight: 700; }
.ptag.far { color: var(--text2); background: rgba(143, 180, 217, 0.14); border: 1px solid rgba(143, 180, 217, 0.25); font-weight: 400; }
.plot-bars { display: flex; flex-direction: column; gap: 4px; }
.bar-row { display: flex; align-items: center; gap: 7px; font-size: 10.5px; color: var(--text2); min-height: 16px; }
.bl { width: 24px; flex: none; }
.bar { flex: 1; height: 6px; border-radius: 3px; background: rgba(143, 180, 217, 0.16); overflow: hidden; }
.bar i { display: block; height: 100%; border-radius: 3px; transition: width 0.25s linear; }
.bar.water i { background: var(--series2); }
.bar-row b { width: 34px; text-align: right; color: var(--text); font-variant-numeric: tabular-nums; }
.bar-row em { font-style: normal; color: var(--text2); font-size: 10px; white-space: nowrap; }
.bar-row em.weed { color: var(--warn); }
.cycle-line { font-size: 10px; color: var(--text2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.seed-row { display: flex; align-items: center; gap: 6px; }
.sl { font-size: 10px; color: var(--text2); }
.seed-chip {
  font-size: 11px; padding: 3px 10px; border-radius: 12px; cursor: pointer;
  color: var(--text2); background: rgba(143, 180, 217, 0.08); border: 1px solid rgba(143, 180, 217, 0.24);
}
.seed-chip.on { color: #06231a; background: var(--accent); border-color: var(--accent); font-weight: 700; }
.act-row { display: flex; gap: 6px; flex-wrap: wrap; }
.ab {
  font-size: 12px; padding: 6px 12px; border-radius: 8px; cursor: pointer; white-space: nowrap;
  color: var(--text); background: rgba(143, 180, 217, 0.1); border: 1px solid rgba(143, 180, 217, 0.28);
  transition: all 0.15s;
}
.ab kbd {
  font-family: inherit; font-size: 9px; font-weight: 700; margin-left: 3px; padding: 0 4px; border-radius: 3px;
  background: rgba(0, 0, 0, 0.32); color: inherit;
}
.ab:hover:not(:disabled) { background: rgba(75, 227, 180, 0.18); border-color: var(--accent); transform: translateY(-1px); }
.ab:disabled { opacity: 0.32; cursor: not-allowed; }
.ab.plant:hover:not(:disabled), .ab.grow:hover:not(:disabled) { background: rgba(159, 214, 92, 0.18); border-color: #9fd65c; }
.ab.harvest { color: var(--warn); border-color: rgba(245, 200, 107, 0.5); background: rgba(245, 200, 107, 0.1); font-weight: 700; }
.ab.harvest:hover:not(:disabled) { background: rgba(245, 200, 107, 0.22); border-color: var(--warn); }
.ab.harvest.all { color: #06231a; background: var(--warn); border-color: var(--warn); }
.ab.harvest.all:hover:not(:disabled) { background: var(--warn); }
.ab.water:hover:not(:disabled) { background: rgba(84, 165, 230, 0.2); border-color: var(--series2); }
.gh-empty { font-size: 12px; color: var(--text2); line-height: 1.6; padding: 6px 2px; }
.gh-empty b { color: var(--accent); }

.gh-right { display: flex; flex-direction: column; gap: 5px; justify-content: center; }
.speed-row { display: flex; gap: 3px; }
.sp {
  flex: 1; font-size: 10px; padding: 4px 0; border-radius: 5px; cursor: pointer;
  color: var(--text2); background: rgba(143, 180, 217, 0.08); border: 1px solid rgba(143, 180, 217, 0.22);
}
.sp.on { color: #06231a; background: var(--accent); border-color: var(--accent); font-weight: 700; }
.sp.pp { flex: none; width: 28px; color: var(--accent); }
.gh-btn {
  font-size: 11.5px; padding: 5px 10px; border-radius: 7px; cursor: pointer;
  color: var(--accent); background: rgba(75, 227, 180, 0.1); border: 1px solid rgba(75, 227, 180, 0.42);
}
.gh-btn:hover:not(:disabled) { background: rgba(75, 227, 180, 0.22); }
.gh-btn:disabled { opacity: 0.35; cursor: not-allowed; }
.gh-btn.harvest { color: #06231a; background: var(--warn); border-color: var(--warn); font-weight: 700; }
.gh-btn.harvest:hover:not(:disabled) { background: var(--warn); filter: brightness(1.1); }
.gh-btn.exit { color: var(--text2); border-color: rgba(143, 180, 217, 0.3); background: rgba(143, 180, 217, 0.08); }
.gh-btn.exit:hover { color: var(--text); }

@media (max-width: 1100px) {
  .garden-hud { grid-template-columns: 190px 1fr 156px; gap: 10px; }
}
@media (max-width: 899px) {
  .garden-hud {
    left: 8px; right: 8px; bottom: 58px; transform: none; width: auto;
    grid-template-columns: 1fr; gap: 7px; padding: 8px 10px; max-height: 52vh; overflow-y: auto;
  }
  .gh-left { flex-direction: row; flex-wrap: wrap; align-items: center; }
  .gh-title { width: 100%; }
  .gh-map-wrap { flex: 1; min-width: 0; }
  .gh-keys { width: 100%; flex: none; }
  .gh-right { flex-direction: row; flex-wrap: wrap; }
  .speed-row { flex: 1; min-width: 140px; }
  .gh-btn { flex: none; }
}
</style>
