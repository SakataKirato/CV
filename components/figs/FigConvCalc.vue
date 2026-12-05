<script setup lang="ts">
// 畳み込みの計算例。→ キーで窓が1つずつ進む（スライドに clicks: 8 を指定）
// 文字サイズは font-size 属性ではなく style で指定する（ページのCSSに上書きされるため）
import { computed } from 'vue'
import { P, tint } from '../../utils/palette'
import { useClickStep } from '../../utils/useClickStep'

const props = defineProps<{ step?: number }>()

const I = [
  [1, 0, 2, 1, 0],
  [0, 1, 3, 1, 1],
  [2, 1, 0, 0, 2],
  [1, 3, 1, 2, 0],
  [0, 1, 2, 1, 1],
]
const K = [
  [1, 0, -1],
  [1, 0, -1],
  [1, 0, -1],
]
const out = [0, 1, 2].map(r => [0, 1, 2].map(c =>
  K.flatMap((row, i) => row.map((k, j) => I[r + i][c + j] * k)).reduce((a, b) => a + b, 0)))

const clickStep = useClickStep(8)

const step = computed(() => Math.min(Math.max(props.step ?? clickStep.value, 0), 8))
const pr = computed(() => Math.floor(step.value / 3))
const pc = computed(() => step.value % 3)
const inWin = (r: number, c: number) => r >= pr.value && r < pr.value + 3 && c >= pc.value && c < pc.value + 3
const fmt = (k: number) => (k < 0 ? `(${k})` : `${k}`)
const formula = computed(() => {
  const terms = K.flatMap((row, i) => row.map((k, j) => `${I[pr.value + i][pc.value + j]}×${fmt(k)}`))
  return `${terms.join(' + ')} = ${out[pr.value][pc.value]}`
})

const c = 40
const ix = 20, iy = 30, kx = 270, ky = 70, ox = 460, oy = 70
</script>

<template>
  <div class="conv-calc">
  <svg viewBox="0 0 620 300" style="font-size: 16px">
    <!-- 入力 -->
    <template v-for="(row, r) in I" :key="`i${r}`">
      <g v-for="(x, cc) in row" :key="cc">
        <rect :x="ix + cc * c" :y="iy + r * c" :width="c" :height="c"
          :fill="inWin(r, cc) ? tint(P.b, 0.15) : '#fff'" :stroke="P.rule" />
        <text :x="ix + (cc + 0.5) * c" :y="iy + (r + 0.5) * c + 6" text-anchor="middle" :fill="P.ink">{{ x }}</text>
      </g>
    </template>
    <rect :x="ix + pc * c" :y="iy + pr * c" :width="3 * c" :height="3 * c" fill="none" :stroke="P.b" stroke-width="3" />
    <text :x="ix + 2.5 * c" :y="iy + 5 * c + 24" text-anchor="middle" :fill="P.soft" style="font-size: 13px">入力 I（5×5）</text>

    <text x="245" y="136" text-anchor="middle" :fill="P.soft" style="font-size: 24px">∗</text>

    <!-- カーネル -->
    <template v-for="(row, r) in K" :key="`k${r}`">
      <g v-for="(x, cc) in row" :key="cc">
        <rect :x="kx + cc * c" :y="ky + r * c" :width="c" :height="c" :fill="tint(P.r, 0.1)" :stroke="P.r" />
        <text :x="kx + (cc + 0.5) * c" :y="ky + (r + 0.5) * c + 6" text-anchor="middle" :fill="P.r" style="font-weight: 700">{{ x }}</text>
      </g>
    </template>
    <text :x="kx + 1.5 * c" :y="ky + 3 * c + 24" text-anchor="middle" :fill="P.soft" style="font-size: 13px">カーネル K（3×3）</text>

    <text x="430" y="136" text-anchor="middle" :fill="P.soft" style="font-size: 24px">=</text>

    <!-- 出力 -->
    <template v-for="(row, r) in out" :key="`o${r}`">
      <g v-for="(x, cc) in row" :key="cc">
        <rect :x="ox + cc * c" :y="oy + r * c" :width="c" :height="c"
          :fill="r * 3 + cc === step ? tint(P.b, 0.35) : '#fff'"
          :stroke="r * 3 + cc === step ? P.b : P.rule" :stroke-width="r * 3 + cc === step ? 2.5 : 1" />
        <text v-if="r * 3 + cc <= step" :x="ox + (cc + 0.5) * c" :y="oy + (r + 0.5) * c + 6"
          text-anchor="middle" :fill="P.ink" style="font-weight: 700">{{ x }}</text>
      </g>
    </template>
    <text :x="ox + 1.5 * c" :y="oy + 3 * c + 24" text-anchor="middle" :fill="P.soft" style="font-size: 13px">出力（3×3）</text>

    <!-- 計算式 -->
    <rect x="20" y="258" width="580" height="34" rx="6" :fill="tint(P.b, 0.08)" />
    <text x="310" y="281" text-anchor="middle" :fill="P.ink" style="font-size: 12.5px; font-family: JetBrains Mono, monospace">{{ formula }}</text>
  </svg>

  </div>
</template>

<style scoped>
.conv-calc { display: flex; flex-direction: column; width: 100%; height: 100%; }
.conv-calc svg { flex: 1; min-height: 0; width: 100%; }
</style>
