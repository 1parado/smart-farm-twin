<script setup>
import { ref, watch } from 'vue'
import { farm, ackAlerts, setSpeed, togglePause, toggleTour, togglePanels, togglePatrol } from '../store/farmStore.js'
import EnvPanel from './EnvPanel.vue'
import CropPanel from './CropPanel.vue'
import GardenPanel from './GardenPanel.vue'
import DevicePanel from './DevicePanel.vue'
import UtilityPanel from './UtilityPanel.vue'
import EventPanel from './EventPanel.vue'
import DeviceControls from './DeviceControls.vue'
import VideoPanel from './VideoPanel.vue'

const expanded = ref(false)
const tab = ref('overview')
// 进入巡园模式时自动收起数据抽屉，避免与园丁操作台重叠
watch(() => farm.patrol, (v) => { if (v) expanded.value = false })
const segs = [
  { k: 'overview', label: '概览' },
  { k: 'env', label: '环境' },
  { k: 'crop', label: '作物' },
  { k: 'garden', label: '菜园' },
  { k: 'device', label: '设备' },
  { k: 'util', label: '水电' },
  { k: 'events', label: '事件' },
  { k: 'ctrl', label: '控制' },
  { k: 'sur', label: '监控' }
]
const on = (k) => (tab.value = k)
</script>

<template>
  <div class="sheet" :class="{ open: expanded, collapsed: farm.panelsHidden }">
    <div class="peek" @click="expanded = !expanded">
      <div class="pchips">
        <span class="pchip">产量 <b>{{ farm.snap.stats.todayYield.toLocaleString() }}kg</b></span>
        <span class="pchip">在线 <b>{{ farm.snap.stats.onlineRate }}%</b></span>
        <span class="pchip" :class="{ amber: farm.snap.stats.alerts > 0 }">告警 <b>{{ farm.snap.stats.alerts }}</b></span>
        <span class="pchip">土壤 <b>{{ farm.snap.env.soil.toFixed(0) }}%</b></span>
      </div>
      <span class="handle">{{ expanded ? '收起 ▾' : '数据 ▴' }}</span>
    </div>

    <div class="body" v-show="expanded">
      <div class="segs-toggle">
        <button v-for="s in segs" :key="s.k" :class="{ on: tab === s.k }" @click="on(s.k)">{{ s.label }}</button>
        <button class="hide-panel" title="隐藏数据面板" @click="togglePanels">▢ 隐藏</button>
      </div>

      <div class="content">
        <!-- 概览 -->
        <div v-show="tab === 'overview'" class="ov">
          <div class="cards">
            <div class="card">
              <span class="k">今日产量</span>
              <span class="v green">{{ farm.snap.stats.todayYield.toLocaleString() }}<i>kg</i></span>
            </div>
            <div class="card">
              <span class="k">设备在线率</span>
              <span class="v blue">{{ farm.snap.stats.onlineRate }}<i>%</i></span>
            </div>
            <div class="card" :class="{ alert: farm.snap.stats.alerts > 0 }">
              <span class="k">待确认告警</span>
              <span class="v amber">{{ farm.snap.stats.alerts }}<i>条</i></span>
              <button v-if="farm.snap.stats.alerts" class="ack" @click.stop="ackAlerts">确认</button>
            </div>
          </div>
          <div class="linkrow">
            <span class="chip" :class="{ on: farm.snap.gh.shadeDeploy > 0.5 }">遮阳</span>
            <span class="chip" :class="{ on: farm.snap.gh.ventMode === 'open' }">天窗</span>
            <span class="chip" :class="{ on: farm.snap.gh.lightsOn }">补光灯</span>
            <span class="chip" :class="{ on: farm.snap.gh.fansOn }">风机</span>
            <span class="chip" :class="{ on: farm.snap.gh.irrigating }">喷淋</span>
            <span class="wk"><i class="wdot" :class="farm.snap.worker.state"></i>{{ farm.snap.worker.task || '园区环线巡逻' }}</span>
          </div>
        </div>

        <EnvPanel v-show="tab === 'env'" />
        <CropPanel v-show="tab === 'crop'" />
        <GardenPanel v-show="tab === 'garden'" />
        <DevicePanel v-show="tab === 'device'" />
        <UtilityPanel v-show="tab === 'util'" />

        <!-- 事件 -->
        <div v-show="tab === 'events'" class="panel ev">
          <div class="panel-head">智能联动事件
            <span class="sub-r">{{ farm.snap.events.length }} 条<template v-if="farm.snap.stats.alerts"> · <b class="lk" @click.stop="ackAlerts">确认告警</b></template></span>
          </div>
          <EventPanel />
        </div>

        <!-- 控制 -->
        <div v-show="tab === 'ctrl'" class="ctrl">
          <div class="crow">
            <button class="cbtn pp" @click="togglePause">{{ farm.snap.paused ? '▶ 继续' : '⏸ 暂停' }}</button>
            <button v-for="s in farm.speeds" :key="s" class="cbtn" :class="{ on: farm.snap.speed === s && !farm.snap.paused }" @click="setSpeed(s)">
              {{ farm.speedLabels[s] }}
            </button>
          </div>
          <div class="crow">
            <button class="cbtn" :class="{ on: farm.patrol }" @click="togglePatrol">🚶 巡园模式</button>
            <button class="cbtn" :class="{ on: farm.tour }" @click="toggleTour">◎ 园区巡游</button>
            <button class="cbtn" :class="{ on: tab === 'sur' }" @click="on('sur')">🖥 监控模拟</button>
          </div>
          <DeviceControls class="crow" :views="['greenhouse', 'garden']" />
        </div>

        <!-- 监控 -->
        <VideoPanel v-if="tab === 'sur'" fluid />
      </div>
    </div>
  </div>
</template>

<style scoped>
.sheet {
  position: absolute; left: 0; right: 0; bottom: 0; z-index: 30;
  transition: transform 0.28s ease;
  background: linear-gradient(180deg, rgba(6, 18, 22, 0.72), rgba(5, 15, 18, 0.95) 30%);
  border-top: 1px solid var(--border);
  border-radius: 14px 14px 0 0;
  backdrop-filter: blur(10px);
  padding-bottom: env(safe-area-inset-bottom);
}
.sheet.collapsed { transform: translateY(100%); }
.peek { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 14px; cursor: pointer; }
.pchips { display: flex; gap: 7px; overflow-x: auto; scrollbar-width: none; flex: 1; }
.pchips::-webkit-scrollbar { display: none; }
.pchip {
  flex: none; font-size: 11px; color: var(--text2); padding: 4px 10px; border-radius: 14px;
  background: rgba(143, 180, 217, 0.08); border: 1px solid rgba(143, 180, 217, 0.18);
}
.pchip b { color: var(--text); font-variant-numeric: tabular-nums; margin-left: 2px; }
.pchip.amber { border-color: rgba(245, 200, 107, 0.45); }
.pchip.amber b { color: var(--warn); }
.handle { flex: none; font-size: 11px; color: var(--accent); padding-left: 6px; }

.body { max-height: 58vh; display: flex; flex-direction: column; }
.segs-toggle { display: flex; gap: 6px; padding: 0 14px 10px; overflow-x: auto; scrollbar-width: none; }
.segs-toggle::-webkit-scrollbar { display: none; }
.segs-toggle button {
  flex: none; font-size: 12px; padding: 5px 13px; border-radius: 6px; cursor: pointer;
  color: var(--text2); background: transparent; border: 1px solid rgba(143, 180, 217, 0.22);
}
.segs-toggle button.on { color: #06231a; background: var(--accent); border-color: var(--accent); font-weight: 700; }
.segs-toggle .hide-panel { color: var(--accent); border-color: var(--accent); }
.content { overflow-y: auto; padding: 2px 14px 14px; }
.content::-webkit-scrollbar { width: 4px; }
.content::-webkit-scrollbar-thumb { background: rgba(75, 227, 180, 0.3); border-radius: 2px; }

.content :deep(.panel) { background: transparent; border: none; backdrop-filter: none; padding: 4px 2px 10px; box-shadow: none; }
.content :deep(.panel::before) { display: none; }
.content :deep(.garden-panel .plots) { height: 148px; flex: none; }

.cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.card {
  position: relative; display: flex; flex-direction: column; gap: 4px; padding: 10px 12px;
  background: var(--bg-panel); border: 1px solid var(--border); border-radius: 10px;
}
.card .k { font-size: 10px; color: var(--text2); }
.card .v { font-size: 20px; font-weight: 700; font-variant-numeric: tabular-nums; }
.card .v i { font-size: 10px; font-style: normal; color: var(--text2); margin-left: 2px; font-weight: 400; }
.v.green { color: var(--accent); } .v.blue { color: var(--series2); } .v.amber { color: var(--warn); }
.ack {
  position: absolute; right: 8px; bottom: 8px;
  font-size: 10px; padding: 2px 8px; border-radius: 5px; cursor: pointer;
  color: var(--warn); background: rgba(245, 200, 107, 0.12); border: 1px solid rgba(245, 200, 107, 0.4);
}
.linkrow { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 12px; }
.chip { font-size: 11px; padding: 3px 10px; border-radius: 4px; color: var(--text2); border: 1px solid rgba(143, 180, 217, 0.25); }
.chip.on { color: #06231a; background: var(--accent); border-color: var(--accent); font-weight: 700; }
.wk { font-size: 11px; color: var(--text2); display: flex; align-items: center; gap: 5px; margin-left: auto; }
.wdot { width: 7px; height: 7px; border-radius: 50%; background: #6b7680; }
.wdot.walk { background: var(--series2); animation: blink 1s infinite; }
.wdot.work { background: var(--accent); animation: blink 0.6s infinite; }
@keyframes blink { 50% { opacity: 0.35; } }

.ev { display: flex; flex-direction: column; min-height: 120px; }
.ev .events { max-height: 40vh; }
.lk { color: var(--warn); cursor: pointer; text-decoration: underline; }

.ctrl { display: flex; flex-direction: column; gap: 12px; padding-top: 4px; }
.crow { display: flex; gap: 7px; flex-wrap: wrap; align-items: center; }
.cbtn {
  font-size: 12px; padding: 7px 13px; border-radius: 7px; cursor: pointer;
  color: var(--text2); background: rgba(143, 180, 217, 0.08); border: 1px solid rgba(143, 180, 217, 0.25);
}
.cbtn.on { color: var(--accent); border-color: var(--accent); background: rgba(75, 227, 180, 0.12); }
.cbtn.pp { color: var(--text); }
</style>
