<script setup lang="ts">
// パラメータ共有：同じカーネル W を全位置で使う
import { P, tint } from '../../utils/palette'

const c = 24, ix = 20, iy = 56, n = 6
const oc = 24, ox = 290, oy = 80, o = 4
const pos = [[0, 0], [1, 2], [3, 3]] // 出力の (行, 列)
const kc = 18, kx = 178, ky = 6
</script>

<template>
  <svg viewBox="0 0 410 230" class="w-full h-full" style="font-size: 12px">
    <!-- 入力 -->
    <template v-for="r in n" :key="`i${r}`">
      <rect v-for="cc in n" :key="cc" :x="ix + (cc - 1) * c" :y="iy + (r - 1) * c" :width="c" :height="c" fill="#fff" :stroke="P.rule" />
    </template>
    <text :x="ix + n * c / 2" :y="iy + n * c + 20" text-anchor="middle" :fill="P.soft">入力</text>

    <!-- 出力 -->
    <template v-for="r in o" :key="`o${r}`">
      <rect v-for="cc in o" :key="cc" :x="ox + (cc - 1) * oc" :y="oy + (r - 1) * oc" :width="oc" :height="oc" fill="#fff" :stroke="P.rule" />
    </template>
    <text :x="ox + o * oc / 2" :y="iy + n * c + 20" text-anchor="middle" :fill="P.soft">出力</text>

    <!-- 同じ窓を3か所に -->
    <g v-for="([r, cc], i) in pos" :key="i">
      <rect :x="ix + cc * c" :y="iy + r * c" :width="3 * c" :height="3 * c" :fill="tint(P.b, 0.12)" :stroke="P.b" stroke-width="2.5" />
      <line :x1="ix + (cc + 1.5) * c" :y1="iy + (r + 1.5) * c" :x2="ox + (cc + 0.5) * oc" :y2="oy + (r + 0.5) * oc"
        :stroke="P.b" stroke-width="1.2" stroke-dasharray="4 3" />
      <circle :cx="ix + (cc + 1.5) * c" :cy="iy + (r + 1.5) * c" r="3" :fill="P.b" />
      <rect :x="ox + cc * oc" :y="oy + r * oc" :width="oc" :height="oc" :fill="tint(P.b, 0.4)" :stroke="P.b" stroke-width="2" />
    </g>

    <!-- カーネル W（1組だけ） -->
    <template v-for="r in 3" :key="`k${r}`">
      <g v-for="cc in 3" :key="cc">
        <rect :x="kx + (cc - 1) * kc" :y="ky + (r - 1) * kc" :width="kc" :height="kc" :fill="tint(P.r, 0.12)" :stroke="P.r" />
        <text :x="kx + (cc - 0.5) * kc" :y="ky + (r - 0.5) * kc + 4" text-anchor="middle" :fill="P.r" style="font-size: 9px">w{{ (r - 1) * 3 + cc }}</text>
      </g>
    </template>
    <text :x="kx + 3 * kc + 8" :y="ky + 22" :fill="P.r" style="font-weight: 700">カーネル W</text>
    <text :x="kx + 3 * kc + 8" :y="ky + 40" :fill="P.soft">（9個の重みを全位置で共有）</text>
  </svg>
</template>
