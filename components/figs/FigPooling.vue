<script setup lang="ts">
// 2×2 Pooling（Max と Average）
import { P, tint } from '../../utils/palette'

const X = [
  [1, 3, 2, 1],
  [4, 6, 5, 0],
  [3, 1, 1, 2],
  [0, 2, 7, 4],
]
const qc = [[P.r, P.g], [P.b, P.amber]]
const c = 40, ix = 20, iy = 50
const block = (br: number, bc: number) => [X[2 * br][2 * bc], X[2 * br][2 * bc + 1], X[2 * br + 1][2 * bc], X[2 * br + 1][2 * bc + 1]]
const mx = [0, 1].map(br => [0, 1].map(bc => Math.max(...block(br, bc))))
const av = [0, 1].map(br => [0, 1].map(bc => block(br, bc).reduce((a, b) => a + b, 0) / 4))
const isMax = (r: number, cc: number) => X[r][cc] === mx[r >> 1][cc >> 1]
const outs = [
  { name: 'Max Pooling', v: mx, y: 40 },
  { name: 'Average Pooling', v: av, y: 158 },
]
</script>

<template>
  <svg viewBox="0 0 400 260" class="w-full h-full" style="font-size: 15px">
    <template v-for="(row, r) in X" :key="r">
      <g v-for="(x, cc) in row" :key="cc">
        <rect :x="ix + cc * c" :y="iy + r * c" :width="c" :height="c" :fill="tint(qc[r >> 1][cc >> 1], 0.15)" stroke="#fff" stroke-width="2" />
        <text :x="ix + (cc + 0.5) * c" :y="iy + (r + 0.5) * c + 5" text-anchor="middle"
          :fill="isMax(r, cc) ? qc[r >> 1][cc >> 1] : P.ink" :style="{ fontWeight: isMax(r, cc) ? 700 : 400 }">{{ x }}</text>
      </g>
    </template>
    <text :x="ix + 2 * c" :y="iy + 4 * c + 24" text-anchor="middle" :fill="P.soft" style="font-size: 12px">入力 4×4（2×2ごとにまとめる）</text>

    <g v-for="o in outs" :key="o.name">
      <line :x1="ix + 4 * c + 10" :y1="iy + 2 * c" :x2="256" :y2="o.y + c" :stroke="P.soft" stroke-width="1.2" />
      <text x="264" :y="o.y - 8" :fill="P.ink" style="font-size: 12px; font-weight: 700">{{ o.name }}</text>
      <template v-for="(row, r) in o.v" :key="r">
        <g v-for="(x, cc) in row" :key="cc">
          <rect :x="264 + cc * c" :y="o.y + r * c" :width="c" :height="c" :fill="tint(qc[r][cc], 0.25)" stroke="#fff" stroke-width="2" />
          <text :x="264 + (cc + 0.5) * c" :y="o.y + (r + 0.5) * c + 5" text-anchor="middle" :fill="P.ink" style="font-weight: 700">{{ x }}</text>
        </g>
      </template>
    </g>
  </svg>
</template>
