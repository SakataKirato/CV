<script setup lang="ts">
// MNIST の画像（28×28）を784次元のベクトルに平坦化し、全結合層につなぐ
// 画像の1行（28画素）がベクトル上で連続した28個になることを、9行目（「7」の横棒）で示す
// 文字サイズは font-size 属性ではなく style で指定する（ページのCSSに上書きされるため）
import { P, tint } from '../../utils/palette'
import { mnistSeven } from '../../utils/mnistSample'

// MNIST は黒地に白い文字。表示は白地に黒い文字に反転する
const gray = (v: number) => { const x = 255 - v; return `rgb(${x}, ${x}, ${x})` }

const ROW = 8 // 強調する行（0始まり。9行目）
const row = mnistSeven[ROW]

const c = 5.4, ix = 10, iy = 72 // 画像
const vx = 214, vw = 12, vh = 6, vy = 64 // ベクトルの表示区間
const hidden = Array.from({ length: 6 }, (_, i) => 70 + i * 32)
const out = Array.from({ length: 10 }, (_, i) => 52 + i * 22)
</script>

<template>
  <svg viewBox="0 0 470 300" class="w-full h-full" style="font-size: 12px">
    <!-- 画像 28×28 -->
    <rect :x="ix" :y="iy" :width="28 * c" :height="28 * c" fill="#fff" :stroke="P.rule" />
    <template v-for="(r, ri) in mnistSeven" :key="`r${ri}`">
      <template v-for="(v, ci) in r" :key="ci">
        <rect v-if="v > 0" :x="ix + ci * c" :y="iy + ri * c" :width="c + 0.3" :height="c + 0.3" :fill="gray(v)" />
      </template>
    </template>
    <rect :x="ix" :y="iy + ROW * c" :width="28 * c" :height="c" fill="none" :stroke="P.b" stroke-width="1.5" />
    <text :x="ix + 14 * c" y="268" text-anchor="middle" :fill="P.soft">画像 28×28</text>
    <text :x="ix + 14 * c" y="284" text-anchor="middle" :fill="P.faint" style="font-size: 10px">（MNIST）</text>

    <!-- 行 → ベクトル区間の対応 -->
    <line :x1="ix + 28 * c" :y1="iy + ROW * c" :x2="vx" :y2="vy" :stroke="P.b" stroke-dasharray="3 3" />
    <line :x1="ix + 28 * c" :y1="iy + (ROW + 1) * c" :x2="vx" :y2="vy + 28 * vh" :stroke="P.b" stroke-dasharray="3 3" />
    <text x="187" y="30" text-anchor="middle" :fill="P.ink" style="font-weight: 700">平坦化</text>
    <line x1="168" y1="38" x2="202" y2="38" :stroke="P.soft" stroke-width="1.5" />
    <polygon points="208,38 200,34 200,42" :fill="P.soft" />

    <!-- 全結合 -->
    <g :stroke="P.rule" stroke-width="0.5">
      <template v-for="(_, i) in row" :key="`l${i}`">
        <line v-for="h in hidden" :key="h" :x1="vx + vw" :y1="vy + (i + 0.5) * vh" x2="311" :y2="h" />
      </template>
      <template v-for="h in hidden" :key="`m${h}`">
        <line v-for="y in out" :key="y" x1="329" :y1="h" x2="413" :y2="y" />
      </template>
    </g>

    <!-- ベクトル（9行目の28画素の区間だけ表示） -->
    <text :x="vx + vw / 2" :y="vy - 6" text-anchor="middle" :fill="P.soft" style="font-size: 14px">⋮</text>
    <rect v-for="(v, i) in row" :key="`v${i}`" :x="vx" :y="vy + i * vh" :width="vw" :height="vh" :fill="gray(v)" :stroke="P.rule" stroke-width="0.4" />
    <rect :x="vx" :y="vy" :width="vw" :height="28 * vh" fill="none" :stroke="P.b" stroke-width="1.5" />
    <text :x="vx + vw / 2" :y="vy + 28 * vh + 16" text-anchor="middle" :fill="P.soft" style="font-size: 14px">⋮</text>
    <text :x="vx + vw / 2" y="268" text-anchor="middle" :fill="P.soft">784次元</text>
    <text :x="vx + vw / 2" y="284" text-anchor="middle" :fill="P.faint" style="font-size: 10px">（9行目の28個）</text>

    <!-- 隠れ層・出力 -->
    <circle v-for="h in hidden" :key="`c${h}`" cx="320" :cy="h" r="9" fill="#fff" :stroke="P.ink" stroke-width="1.5" />
    <g v-for="(y, k) in out" :key="`o${k}`">
      <circle cx="420" :cy="y" r="7" fill="#fff" :stroke="P.ink" stroke-width="1.5" />
      <text x="433" :y="y + 4" :fill="P.soft" style="font-size: 10px">{{ k }}</text>
    </g>
    <text x="320" y="268" text-anchor="middle" :fill="P.soft">隠れ層</text>
    <text x="425" y="284" text-anchor="middle" :fill="P.soft">出力（0〜9）</text>
    <text x="370" y="30" text-anchor="middle" :fill="P.ink" style="font-weight: 700">全結合層</text>
  </svg>
</template>
