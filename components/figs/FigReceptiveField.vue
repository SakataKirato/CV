<script setup lang="ts">
// 3×3畳み込みを重ねると受容野が広がる（1次元方向で表示）
import { P, tint } from '../../utils/palette'

const n = 9, c = 30, x0 = 70, h = 26
const rows = [
  { name: '層3', y: 20, lo: 4, hi: 4 },
  { name: '層2', y: 76, lo: 3, hi: 5 },
  { name: '層1', y: 132, lo: 2, hi: 6 },
  { name: '入力', y: 188, lo: 1, hi: 7 },
]
const cols = [P.b, P.b, P.g, P.r]
</script>

<template>
  <svg viewBox="0 0 430 250" class="w-full h-full" style="font-size: 13px">
    <!-- 円錐 -->
    <polygon v-for="i in 3" :key="`p${i}`"
      :points="`${x0 + rows[i - 1].lo * c},${rows[i - 1].y + h} ${x0 + (rows[i - 1].hi + 1) * c},${rows[i - 1].y + h} ${x0 + (rows[i].hi + 1) * c},${rows[i].y} ${x0 + rows[i].lo * c},${rows[i].y}`"
      :fill="tint(P.b, 0.12)" />

    <g v-for="(r, i) in rows" :key="r.name">
      <text :x="x0 - 12" :y="r.y + h / 2 + 5" text-anchor="end" :fill="P.ink" style="font-weight: 700">{{ r.name }}</text>
      <rect v-for="k in n" :key="k" :x="x0 + (k - 1) * c" :y="r.y" :width="c" :height="h"
        :fill="k - 1 >= r.lo && k - 1 <= r.hi ? tint(P.b, 0.25 + 0.15 * (3 - i)) : '#fff'"
        :stroke="k - 1 >= r.lo && k - 1 <= r.hi ? P.b : P.rule" />
      <text :x="x0 + n * c + 14" :y="r.y + h / 2 + 5" :fill="P.b" style="font-weight: 700">{{ r.hi - r.lo + 1 }}</text>
    </g>
    <text :x="x0 + n * c + 14" y="12" :fill="P.soft" style="font-size: 11px">見る幅</text>
    <text x="215" y="240" text-anchor="middle" :fill="P.soft" style="font-size: 12px">3×3畳み込みを3層重ねると、層3の1画素は入力の7×7を見る</text>
  </svg>
</template>
