<script setup lang="ts">
// カーネルサイズの比較（入力 7×7 の上に重ねる）
import { P, tint } from '../../utils/palette'

const n = 7, c = 16
const panels = [
  { k: 1, col: P.r },
  { k: 3, col: P.g },
  { k: 5, col: P.b },
]
</script>

<template>
  <svg viewBox="0 0 420 190" class="w-full h-full" style="font-size: 12px">
    <g v-for="(pn, idx) in panels" :key="pn.k" :transform="`translate(${14 + idx * 140}, 14)`">
      <template v-for="r in n" :key="r">
        <rect v-for="cc in n" :key="cc" :x="(cc - 1) * c" :y="(r - 1) * c" :width="c" :height="c" fill="#fff" :stroke="P.rule" />
      </template>
      <rect :x="(3 - (pn.k - 1) / 2) * c" :y="(3 - (pn.k - 1) / 2) * c" :width="pn.k * c" :height="pn.k * c"
        :fill="tint(pn.col, 0.3)" :stroke="pn.col" stroke-width="2.5" />
      <text :x="n * c / 2" :y="n * c + 24" text-anchor="middle" :fill="pn.col" style="font-size: 15px; font-weight: 700">{{ pn.k }}×{{ pn.k }}</text>
      <text :x="n * c / 2" :y="n * c + 44" text-anchor="middle" :fill="P.soft">重み {{ pn.k * pn.k }}個 × C_in</text>
    </g>
  </svg>
</template>
