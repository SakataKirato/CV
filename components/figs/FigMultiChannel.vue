<script setup lang="ts">
// 多チャンネルの畳み込み：C_in枚1組のカーネルが C_out 個 → 出力 C_out チャンネル
// アニメーション：フィルタごとに「各チャンネルで畳み込む → 足し合わせて出力1枚」を繰り返す
// → キーで1段階ずつ進む（スライドに clicks: 6 を指定）
// 文字サイズは font-size 属性ではなく style で指定する（ページのCSSに上書きされるため）
import { computed } from 'vue'
import { P, tint } from '../../utils/palette'
import { useClickStep } from '../../utils/useClickStep'

const props = defineProps<{ step?: number }>()

const inC = [P.r, P.g, P.b]
const inName = ['R', 'G', 'B']
const fColors = [P.b, P.g, P.amber, P.purple]
// 入力
const inp = { x: 20, y: 96, w: 100, d: 12 }
// フィルタ（表示するのは #1, #2, #C_out）。out は対応する出力チャンネルの番号
const filters = [
  { y: 40, c: fColors[0], label: '#1', out: 0, outName: '1' },
  { y: 100, c: fColors[1], label: '#2', out: 1, outName: '2' },
  { y: 196, c: fColors[3], label: '#C_out', out: 3, outName: 'C_out' },
]
const fx = 196, fs = 30, fd = 6
// 出力
const outp = { x: 330, y: 104, w: 84, d: 11 }
const stack = (n: number) => Array.from({ length: n }, (_, i) => n - 1 - i) // 奥から

// ステップ：フィルタごとに 0=畳み込み, 1=足し合わせ。最後（6）は全体
const LAST = 6
const clickStep = useClickStep(LAST)
const step = computed(() => Math.min(Math.max(props.step ?? clickStep.value, 0), LAST))
const done = computed(() => step.value >= LAST)
const fi = computed(() => Math.min(Math.floor(step.value / 2), 2))
const phase = computed(() => step.value % 2)
const cur = computed(() => filters[fi.value])

// 出来上がった出力チャンネル（#2 と #C_out の間の「⋮」のぶんは、#C_out に進んだ時点で埋める）
const filled = computed(() => {
  const s = step.value
  const set = new Set<number>()
  if (s >= 1) set.add(0)
  if (s >= 3) set.add(1)
  if (s >= 4) set.add(2)
  if (s >= 5) set.add(3)
  return set
})
const fcy = (f: { y: number }) => f.y + fs / 2 - fd // フィルタの束の中心の高さ
const sigma = computed(() => ({ x: 296, y: fcy(cur.value) }))
const outSlice = (k: number) => ({ x: outp.x + k * outp.d, y: outp.y - k * outp.d + outp.w / 2 })

const caption = computed(() => {
  if (done.value) return 'C_out 個のフィルタ → 出力は C_out チャンネル'
  if (phase.value === 0) return `フィルタ${cur.value.label}：入力の R・G・B を、それぞれ対応する1枚と畳み込む`
  return `3つの結果を足し合わせる → 出力チャンネル ${cur.value.outName}`
})
</script>

<template>
  <div class="multi-ch">
    <svg viewBox="0 0 480 312" style="font-size: 12px">
      <!-- 入力 -->
      <rect v-for="i in stack(3)" :key="`in${i}`"
        :x="inp.x + i * inp.d" :y="inp.y - i * inp.d" :width="inp.w" :height="inp.w"
        :fill="tint(inC[i], 0.15)" :stroke="inC[i]" :stroke-width="!done && phase === 0 ? 2.5 : 1.5" />
      <text v-for="i in [0, 1, 2]" :key="`inl${i}`" :x="inp.x + i * inp.d + inp.w + 4" :y="inp.y - i * inp.d + 12"
        :fill="inC[i]" style="font-weight: 700; font-size: 11px">{{ inName[i] }}</text>
      <text :x="inp.x + 62" y="234" text-anchor="middle" :fill="P.ink" style="font-weight: 700">入力</text>
      <text :x="inp.x + 62" y="252" text-anchor="middle" :fill="P.soft">C_in × H × W</text>

      <text x="168" y="152" text-anchor="middle" :fill="P.soft" style="font-size: 22px">∗</text>

      <!-- 畳み込み：フィルタの各スライス ↔ 入力の対応するチャンネル -->
      <g v-if="!done && phase === 0">
        <line v-for="i in [0, 1, 2]" :key="`cv${i}`"
          :x1="fx + i * fd" :y1="cur.y - i * fd + fs / 2"
          :x2="inp.x + i * inp.d + inp.w + 16" :y2="inp.y - i * inp.d + 8"
          :stroke="inC[i]" stroke-width="1.8" stroke-dasharray="4 3" />
      </g>

      <!-- フィルタ -->
      <g v-for="(f, k) in filters" :key="f.label" :opacity="done || k === fi ? 1 : 0.28">
        <rect v-for="i in stack(3)" :key="i"
          :x="fx + i * fd" :y="f.y - i * fd" :width="fs" :height="fs"
          :fill="tint(inC[i], 0.2)" :stroke="f.c" :stroke-width="!done && k === fi ? 2.8 : 2" />
        <text :x="fx + fs + 3 * fd + 6" :y="f.y + fs / 2 + 2" :fill="f.c" style="font-weight: 700">{{ f.label }}</text>
      </g>
      <text x="214" y="168" text-anchor="middle" :fill="P.soft" style="font-size: 18px">⋮</text>
      <text x="225" y="252" text-anchor="middle" :fill="P.ink" style="font-weight: 700">カーネル</text>
      <text x="225" y="270" text-anchor="middle" :fill="P.soft">C_out × C_in × k × k</text>

      <!-- 足し合わせ：Σ → 出力チャンネル -->
      <g v-if="!done && phase === 1">
        <line :x1="fx + fs + 2 * fd + 4" :y1="sigma.y" :x2="sigma.x - 13" :y2="sigma.y" :stroke="cur.c" stroke-width="2" />
        <circle :cx="sigma.x" :cy="sigma.y" r="13" fill="#fff" :stroke="cur.c" stroke-width="2" />
        <text :x="sigma.x" :y="sigma.y + 6" text-anchor="middle" :fill="cur.c" style="font-size: 16px; font-weight: 700">Σ</text>
        <line :x1="sigma.x + 13" :y1="sigma.y" :x2="outSlice(cur.out).x - 6" :y2="outSlice(cur.out).y"
          :stroke="cur.c" stroke-width="2" />
        <circle :cx="outSlice(cur.out).x - 4" :cy="outSlice(cur.out).y" r="3.5" :fill="cur.c" />
      </g>
      <text v-if="done" x="304" y="152" text-anchor="middle" :fill="P.soft" style="font-size: 22px">=</text>

      <!-- 出力 -->
      <rect v-for="i in stack(4)" :key="`out${i}`"
        :x="outp.x + i * outp.d" :y="outp.y - i * outp.d" :width="outp.w" :height="outp.w"
        :fill="filled.has(i) ? tint(fColors[i], 0.18) : P.paper"
        :stroke="filled.has(i) ? fColors[i] : P.rule"
        :stroke-width="!done && phase === 1 && i === cur.out ? 3 : 1.5"
        :stroke-dasharray="filled.has(i) ? undefined : '4 3'" />
      <text :x="outp.x + 58" y="234" text-anchor="middle" :fill="P.ink" style="font-weight: 700">出力</text>
      <text :x="outp.x + 58" y="252" text-anchor="middle" :fill="P.soft">C_out × H′ × W′</text>

      <!-- 説明 -->
      <rect x="10" y="284" width="460" height="26" rx="6" :fill="tint(done ? P.ink : cur.c, 0.08)" />
      <text x="240" y="302" text-anchor="middle" :fill="P.ink" style="font-size: 12.5px">{{ caption }}</text>
    </svg>

  </div>
</template>

<style scoped>
.multi-ch { display: flex; flex-direction: column; width: 100%; height: 100%; }
.multi-ch svg { flex: 1; min-height: 0; width: 100%; }
</style>
