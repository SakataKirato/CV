<script setup lang="ts">
// 層が深くなるほど抽象的な特徴を捉える（模式図）
import { P, tint } from '../../utils/palette'

const t = 44, g = 6
const cols = [
  { x: 120, title: '浅い層', sub: 'エッジ・色' },
  { x: 250, title: '中間層', sub: '角・模様' },
  { x: 380, title: '深い層', sub: '部品' },
]
const tile = (ci: number, k: number) => ({ x: cols[ci].x + (k % 2) * (t + g), y: 52 + Math.floor(k / 2) * (t + g) })
const angles = [0, 45, 90, 135]
</script>

<template>
  <svg viewBox="0 0 580 200" class="w-full h-full" style="font-size: 12px">
    <!-- 入力画像：家 -->
    <text x="57" y="36" text-anchor="middle" :fill="P.ink" style="font-weight: 700">入力画像</text>
    <rect x="10" y="52" width="94" height="94" fill="#fff" :stroke="P.rule" />
    <polygon points="22,92 57,62 92,92" :fill="tint(P.r, 0.8)" />
    <rect x="28" y="92" width="58" height="44" fill="#fff" :stroke="P.ink" stroke-width="2" />
    <rect x="36" y="100" width="16" height="14" :fill="tint(P.b, 0.6)" :stroke="P.ink" />
    <rect x="62" y="108" width="14" height="28" :fill="tint(P.amber, 0.6)" :stroke="P.ink" />

    <g v-for="(cl, ci) in cols" :key="cl.title">
      <text :x="cl.x + t + g / 2" y="36" text-anchor="middle" :fill="P.ink" style="font-weight: 700">{{ cl.title }}</text>
      <text :x="cl.x + t + g / 2" y="168" text-anchor="middle" :fill="P.soft">{{ cl.sub }}</text>
      <rect v-for="k in 4" :key="k" :x="tile(ci, k - 1).x" :y="tile(ci, k - 1).y" :width="t" :height="t" fill="#fff" :stroke="P.rule" />
      <line :x1="cl.x - 24" y1="99" :x2="cl.x - 8" y2="99" :stroke="P.soft" stroke-width="1.5" />
      <polygon :points="`${cl.x - 4},99 ${cl.x - 11},95 ${cl.x - 11},103`" :fill="P.soft" />
    </g>

    <!-- 浅い層：向きの違うエッジ -->
    <defs>
      <clipPath v-for="k in 4" :id="`fh-edge-${k - 1}`" :key="k">
        <rect :x="tile(0, k - 1).x" :y="tile(0, k - 1).y" :width="t" :height="t" />
      </clipPath>
    </defs>
    <g v-for="(a, k) in angles" :key="`e${k}`" :clip-path="`url(#fh-edge-${k})`">
      <g :transform="`translate(${tile(0, k).x + t / 2}, ${tile(0, k).y + t / 2}) rotate(${a})`">
        <rect x="-32" y="-32" width="32" height="64" :fill="tint(P.ink, 0.12)" />
        <line x1="0" y1="-32" x2="0" y2="32" :stroke="P.ink" stroke-width="2.5" />
      </g>
    </g>

    <!-- 中間層：角・円弧・縞・格子 -->
    <polyline :points="`${tile(1, 0).x + 12},${tile(1, 0).y + 10} ${tile(1, 0).x + 12},${tile(1, 0).y + 32} ${tile(1, 0).x + 34},${tile(1, 0).y + 32}`"
      fill="none" :stroke="P.ink" stroke-width="2.5" />
    <path :d="`M ${tile(1, 1).x + 10} ${tile(1, 1).y + 34} A 14 14 0 0 1 ${tile(1, 1).x + 34} ${tile(1, 1).y + 34}`"
      fill="none" :stroke="P.ink" stroke-width="2.5" />
    <line v-for="i in 3" :key="`s${i}`" :x1="tile(1, 2).x + 4 + i * 9" :y1="tile(1, 2).y + 6" :x2="tile(1, 2).x - 8 + i * 9" :y2="tile(1, 2).y + 38"
      :stroke="P.ink" stroke-width="2" />
    <template v-for="i in 4" :key="`q${i}`">
      <rect v-for="j in 4" :key="j" v-show="(i + j) % 2 === 0"
        :x="tile(1, 3).x + 6 + (j - 1) * 8" :y="tile(1, 3).y + 6 + (i - 1) * 8" width="8" height="8" :fill="tint(P.ink, 0.6)" />
    </template>

    <!-- 深い層：屋根・窓・ドア・壁 -->
    <polygon :points="`${tile(2, 0).x + 6},${tile(2, 0).y + 32} ${tile(2, 0).x + 22},${tile(2, 0).y + 12} ${tile(2, 0).x + 38},${tile(2, 0).y + 32}`" :fill="tint(P.r, 0.8)" />
    <rect :x="tile(2, 1).x + 12" :y="tile(2, 1).y + 12" width="20" height="18" :fill="tint(P.b, 0.6)" :stroke="P.ink" />
    <line :x1="tile(2, 1).x + 22" :y1="tile(2, 1).y + 12" :x2="tile(2, 1).x + 22" :y2="tile(2, 1).y + 30" :stroke="P.ink" />
    <rect :x="tile(2, 2).x + 15" :y="tile(2, 2).y + 8" width="14" height="30" :fill="tint(P.amber, 0.6)" :stroke="P.ink" />
    <template v-for="i in 3" :key="`b${i}`">
      <rect v-for="j in 2" :key="j" :x="tile(2, 3).x + 6 + (j - 1) * 16 + (i % 2) * 8" :y="tile(2, 3).y + 8 + (i - 1) * 10"
        width="14" height="8" fill="none" :stroke="P.ink" />
    </template>

    <!-- 出力 -->
    <line x1="486" y1="99" x2="502" y2="99" :stroke="P.soft" stroke-width="1.5" />
    <polygon points="506,99 499,95 499,103" :fill="P.soft" />
    <text x="540" y="36" text-anchor="middle" :fill="P.ink" style="font-weight: 700">出力</text>
    <rect x="510" y="80" width="60" height="38" rx="6" :fill="tint(P.b, 0.12)" :stroke="P.b" />
    <text x="540" y="104" text-anchor="middle" :fill="P.b" style="font-size: 14px; font-weight: 700">「家」</text>

    <text x="290" y="194" text-anchor="middle" :fill="P.faint" style="font-size: 11px">※ 模式図（実際の特徴マップではない）</text>
  </svg>
</template>
