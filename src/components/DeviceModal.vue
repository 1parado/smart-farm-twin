<script setup>
import { computed, onMounted, onBeforeUnmount } from 'vue'
import { farm, closeDevice, cycleManual } from '../store/farmStore.js'
import { DEVICES, DEVICE_META, deviceReads } from '../three/world/devices.js'

const dev = computed(() => DEVICES.find((d) => d.id === farm.modal) || null)
const reads = computed(() => (dev.value ? deviceReads(dev.value.id, farm.snap) : []))
const controls = computed(() => (dev.value ? dev.value.keys.map((k) => ({ key: k, ...DEVICE_META[k] })) : []))

const stText = (k) => (farm.snap.manual[k] === null ? '自动' : farm.snap.manual[k] ? '强制开' : '强制关')

const onKey = (e) => { if (e.code === 'Escape') closeDevice() }
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div v-if="dev" class="mask" @click.self="closeDevice">
    <div class="modal">
      <div class="head">
        <span class="icon">{{ dev.icon }}</span>
        <div class="ht">
          <div class="name">{{ dev.name }}</div>
          <div class="sub">{{ dev.readonly ? '实时监测 · 只读' : '智能联动 · 可手动接管' }}</div>
        </div>
        <button class="close" @click="closeDevice">✕</button>
      </div>

      <div class="reads">
        <div v-for="[k, v] in reads" :key="k" class="r">
          <span class="rk">{{ k }}</span><span class="rv">{{ v }}</span>
        </div>
      </div>

      <div v-if="controls.length" class="ctrls">
        <div class="ct">设备接管</div>
        <div v-for="c in controls" :key="c.key" class="crow">
          <span class="cl">{{ c.icon }} {{ c.label }}</span>
          <span class="cs" :class="{ on: c.on(farm.snap) }">{{ c.on(farm.snap) ? '运行中' : '待机' }}</span>
          <button class="cb" :class="{ manual: farm.snap.manual[c.key] !== null }" @click="cycleManual(c.key, c.on(farm.snap))">
            {{ stText(c.key) }}
          </button>
        </div>
        <div class="tip">点击循环切换：自动 → 强制开 → 强制关；操作已写入联动事件流</div>
      </div>

      <div class="foot">
        <span class="esc">Esc 关闭</span>
        <span class="live">农场继续运行</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mask {
  position: fixed; inset: 0; z-index: 40; display: flex; align-items: center; justify-content: center;
  background: rgba(3, 10, 14, 0.55); backdrop-filter: blur(3px);
}
.modal {
  width: 420px; max-width: 92vw; max-height: 80vh; overflow-y: auto;
  background: linear-gradient(180deg, rgba(12, 34, 36, 0.97), rgba(8, 22, 26, 0.97));
  border: 1px solid rgba(75, 227, 180, 0.4); border-radius: 14px; padding: 18px 20px;
  box-shadow: 0 18px 60px rgba(0, 0, 0, 0.6), 0 0 24px rgba(75, 227, 180, 0.1);
}
.head { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
.icon { font-size: 26px; }
.ht { flex: 1; }
.name { font-size: 16px; font-weight: 700; letter-spacing: 1px; color: var(--text); }
.sub { font-size: 11px; color: var(--accent); margin-top: 2px; }
.close {
  width: 30px; height: 30px; border-radius: 50%; cursor: pointer; font-size: 13px;
  color: var(--text2); background: rgba(143, 180, 217, 0.1); border: 1px solid rgba(143, 180, 217, 0.3);
}
.close:hover { color: var(--text); background: rgba(143, 180, 217, 0.2); }
.reads { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 16px; margin-bottom: 14px; }
.r { display: flex; justify-content: space-between; align-items: baseline; padding: 7px 10px; border-radius: 7px; background: rgba(143, 180, 217, 0.07); border: 1px solid rgba(143, 180, 217, 0.15); }
.rk { font-size: 11px; color: var(--text2); }
.rv { font-size: 14px; font-weight: 700; color: var(--text); font-variant-numeric: tabular-nums; }
.ctrls { border-top: 1px dashed rgba(143, 180, 217, 0.25); padding-top: 12px; }
.ct { font-size: 11px; color: var(--text2); letter-spacing: 2px; margin-bottom: 8px; }
.crow { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
.cl { flex: 1; font-size: 13px; color: var(--text); }
.cs { font-size: 11px; color: var(--text2); padding: 2px 8px; border-radius: 4px; border: 1px solid rgba(143, 180, 217, 0.25); }
.cs.on { color: #06231a; background: var(--accent); border-color: var(--accent); font-weight: 700; }
.cb {
  min-width: 64px; font-size: 12px; padding: 5px 10px; border-radius: 6px; cursor: pointer;
  color: var(--text); background: rgba(143, 180, 217, 0.08); border: 1px solid rgba(143, 180, 217, 0.3);
}
.cb:hover { background: rgba(143, 180, 217, 0.18); }
.cb.manual { color: var(--warn); border-color: rgba(245, 200, 107, 0.55); }
.tip { font-size: 10px; color: var(--text2); opacity: 0.8; margin-top: 4px; }
.foot { display: flex; justify-content: space-between; margin-top: 14px; font-size: 11px; color: var(--text2); }
.esc { padding: 2px 8px; border: 1px solid rgba(143, 180, 217, 0.3); border-radius: 4px; }
.live { color: var(--accent); }
</style>
