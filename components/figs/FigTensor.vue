<script setup lang="ts">
// 画像を H×W×C の直方体として表す
import { P, tint } from '../../utils/palette'

const n = 6, cell = 26, d = 30
const x0 = 50, y0 = 100
const size = n * cell
// 奥（B）から手前（R）の順に描く
const slices = [
  { c: P.b, name: 'B', i: 2 },
  { c: P.g, name: 'G', i: 1 },
  { c: P.r, name: 'R', i: 0 },
]
const px = { r: 1, c: 2 } // 拡大する画素
const val = { R: 212, G: 98, B: 45 }
const fx = x0 + (px.c + 1) * cell, fy = y0 + (px.r + 0.5) * cell
</script>

<template>
  <svg viewBox="0 0 440 300" class="w-full h-full" style="font-size: 13px">
    <g v-for="s in slices" :key="s.name">
      <rect :x="x0 + s.i * d" :y="y0 - s.i * d" :width="size" :height="size"
        :fill="tint(s.c, 0.12)" :stroke="s.c" stroke-width="1.5" />
      <line v-for="k in n - 1" :key="`v${k}`"
        :x1="x0 + s.i * d + k * cell" :y1="y0 - s.i * d" :x2="x0 + s.i * d + k * cell" :y2="y0 - s.i * d + size"
        :stroke="tint(s.c, 0.35)" />
      <line v-for="k in n - 1" :key="`h${k}`"
        :x1="x0 + s.i * d" :y1="y0 - s.i * d + k * cell" :x2="x0 + s.i * d + size" :y2="y0 - s.i * d + k * cell"
        :stroke="tint(s.c, 0.35)" />
      <rect :x="x0 + s.i * d + px.c * cell" :y="y0 - s.i * d + px.r * cell" :width="cell" :height="cell"
        :fill="tint(s.c, 0.6)" :stroke="s.c" stroke-width="1.5" />
      <text :x="x0 + s.i * d + size + 6" :y="y0 - s.i * d + 14" :fill="s.c" style="font-weight: 700">{{ s.name }}</text>
    </g>

    <!-- 軸 -->
    <g :stroke="P.ink" stroke-width="1.5" :fill="P.ink">
      <line :x1="x0" :y1="y0 + size + 16" :x2="x0 + size" :y2="y0 + size + 16" />
      <line :x1="x0 - 16" :y1="y0" :x2="x0 - 16" :y2="y0 + size" />
      <line :x1="x0 + size + 26" :y1="y0 + size - 4" :x2="x0 + size + 26 + 2 * d" :y2="y0 + size - 4 - 2 * d" />
    </g>
    <text :x="x0 + size / 2" :y="y0 + size + 34" text-anchor="middle" :fill="P.ink" style="font-weight: 700">W（幅）</text>
    <text :x="x0 - 24" :y="y0 + size / 2" text-anchor="end" :fill="P.ink" style="font-weight: 700">H</text>
    <text :x="x0 + size + 40 + 2 * d" :y="y0 + size - 2 * d" :fill="P.ink" style="font-weight: 700">C</text>

    <!-- 1画素の拡大 -->
    <line :x1="fx" :y1="fy" x2="318" y2="150" :stroke="P.soft" stroke-dasharray="3 3" />
    <rect x="318" y="110" width="112" height="100" rx="8" fill="#fff" :stroke="P.rule" />
    <text x="330" y="132" :fill="P.soft" style="font-size: 12px">1画素 = 3つの値</text>
    <g v-for="(k, i) in (['R', 'G', 'B'] as const)" :key="k">
      <text x="330" :y="156 + i * 20" :fill="[P.r, P.g, P.b][i]" style="font-weight: 700">{{ k }}</text>
      <rect x="348" :y="146 + i * 20" :width="val[k] / 255 * 50" height="12" rx="2" :fill="[P.r, P.g, P.b][i]" />
      <text x="404" :y="156 + i * 20" :fill="P.ink" style="font-size: 12px">{{ val[k] }}</text>
    </g>
  </svg>
</template>
