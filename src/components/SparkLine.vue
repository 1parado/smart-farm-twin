<script setup>
const props = defineProps({
  data: { type: Array, default: () => [] },
  color: { type: String, default: '#4be3b4' },
  width: { type: Number, default: 120 },
  height: { type: Number, default: 34 }
})
</script>

<script>
function path(data, w, h) {
  if (!data || data.length < 2) return { line: '', area: '' }
  const max = Math.max(...data), min = Math.min(...data)
  const span = max - min || 1
  const pts = data.map((v, i) => [
    (i / (data.length - 1)) * (w - 4) + 2,
    h - 3 - ((v - min) / span) * (h - 8)
  ])
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('')
  const area = `${line}L${pts[pts.length - 1][0].toFixed(1)},${h - 1}L${pts[0][0].toFixed(1)},${h - 1}Z`
  return { line, area }
}
export default { methods: { path } }
</script>

<template>
  <svg :width="width" :height="height" class="spark" aria-hidden="true">
    <path :d="path(data, width, height).area" :fill="color" opacity="0.14" />
    <path :d="path(data, width, height).line" :stroke="color" fill="none" stroke-width="1.6" stroke-linecap="round" />
  </svg>
</template>

<style scoped>
.spark { display: block; }
</style>
