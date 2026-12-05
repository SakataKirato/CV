<script setup lang="ts">
// 汎用：入力（パディング付き）と出力のグリッド、カーネルの窓を表示する
import { computed } from 'vue'
import { P, tint } from '../../utils/palette'

const props = withDefaults(defineProps<{
  n?: number // 入力サイズ
  k?: number // カーネルサイズ
  s?: number // ストライド
  p?: number // パディング
  pos?: number // 強調する出力位置（行優先の番号）
  ghost?: boolean // 次の窓位置を点線で表示
  cell?: number
  title?: string
  minN?: number // 複数並べるとき縮尺をそろえるための最小サイズ（入力側）
  minO?: number // 同（出力側）
}>(), { n: 7, k: 3, s: 1, p: 0, pos: 0, ghost: true, cell: 22 })

const N = computed(() => props.n + 2 * props.p)
const o = computed(() => Math.floor((props.n + 2 * props.p - props.k) / props.s) + 1)
const top = computed(() => (props.title ? 30 : 8))
const ox = 10
const gap = 64
const inW = computed(() => N.value * props.cell)
const frameN = computed(() => Math.max(N.value, props.minN ?? 0))
const outX = computed(() => ox + frameN.value * props.cell + gap)
const shift = computed(() => (frameN.value - N.value) * props.cell / 2)
const ix = computed(() => ox + shift.value) // 入力の左上
const iy = computed(() => top.value + shift.value)
const outY = computed(() => top.value + (frameN.value - o.value) * props.cell / 2)
const width = computed(() => outX.value + Math.max(o.value, props.minO ?? 0) * props.cell + 10)
const height = computed(() => top.value + frameN.value * props.cell + 34)

const isPad = (r: number, c: number) =>
  r < props.p || c < props.p || r >= props.p + props.n || c >= props.p + props.n

function win(i: number) {
  const r = Math.floor(i / o.value), c = i % o.value
  return { r, c, x: ix.value + c * props.s * props.cell, y: iy.value + r * props.s * props.cell }
}
const cur = computed(() => win(props.pos))
const next = computed(() => (props.ghost && props.pos + 1 < o.value * o.value ? win(props.pos + 1) : null))
const midY = computed(() => top.value + frameN.value * props.cell / 2)
</script>

<template>
  <svg :viewBox="`0 0 ${width} ${height}`" class="w-full h-full" style="font-size: 12px">
    <text v-if="title" :x="ox" y="18" :fill="P.ink" style="font-size: 14px; font-weight: 700">{{ title }}</text>

    <!-- 入力 -->
    <template v-for="r in N" :key="`r${r}`">
      <rect v-for="c in N" :key="c"
        :x="ix + (c - 1) * cell" :y="iy + (r - 1) * cell" :width="cell" :height="cell"
        :fill="isPad(r - 1, c - 1) ? P.pad : '#fff'" :stroke="P.rule" />
      <template v-for="c in N" :key="`t${c}`">
        <text v-if="isPad(r - 1, c - 1)"
          :x="ix + (c - 0.5) * cell" :y="iy + (r - 0.5) * cell + 4"
          text-anchor="middle" :fill="P.faint" style="font-size: 10px">0</text>
      </template>
    </template>

    <!-- カーネルの窓 -->
    <rect v-if="next" :x="next.x" :y="next.y" :width="k * cell" :height="k * cell"
      fill="none" :stroke="P.g" stroke-width="2.5" stroke-dasharray="5 4" />
    <rect :x="cur.x" :y="cur.y" :width="k * cell" :height="k * cell"
      :fill="tint(P.b, 0.15)" :stroke="P.b" stroke-width="3" />

    <!-- 矢印 -->
    <line :x1="ox + frameN * cell + 12" :y1="midY" :x2="outX - 16" :y2="midY" :stroke="P.soft" stroke-width="1.5" />
    <polygon :points="`${outX - 10},${midY} ${outX - 18},${midY - 5} ${outX - 18},${midY + 5}`" :fill="P.soft" />

    <!-- 出力 -->
    <template v-for="r in o" :key="`o${r}`">
      <rect v-for="c in o" :key="c"
        :x="outX + (c - 1) * cell" :y="outY + (r - 1) * cell" :width="cell" :height="cell"
        fill="#fff" :stroke="P.rule" />
    </template>
    <rect v-if="next" :x="outX + next.c * cell" :y="outY + next.r * cell" :width="cell" :height="cell"
      fill="none" :stroke="P.g" stroke-width="2.5" stroke-dasharray="4 3" />
    <rect :x="outX + cur.c * cell" :y="outY + cur.r * cell" :width="cell" :height="cell"
      :fill="tint(P.b, 0.35)" :stroke="P.b" stroke-width="2.5" />

    <!-- ラベル -->
    <text :x="ox + frameN * cell / 2" :y="top + frameN * cell + 22" text-anchor="middle" :fill="P.soft">
      入力 {{ n }}×{{ n }}{{ p ? `（P=${p}）` : '' }}
    </text>
    <text :x="outX + o * cell / 2" :y="top + frameN * cell + 22" text-anchor="middle" :fill="P.soft">
      出力 {{ o }}×{{ o }}
    </text>
  </svg>
</template>
