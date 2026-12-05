<script setup lang="ts">
// 隠れ層の復習：入力3 → 隠れ層4 → 出力2 の多層パーセプトロン
// バイアスは値が常に 1 のノードとして各層の下に描く（線の本数 ＝ パラメータ数になる）
// 文字サイズは font-size 属性ではなく style で指定する（ページのCSSに上書きされるため）
import { P, tint } from '../../utils/palette'

const col = (x: number, n: number, top: number, gap: number) =>
  Array.from({ length: n }, (_, i) => ({ x, y: top + i * gap }))
const inp = col(60, 3, 90, 55)
const hid = col(200, 4, 62, 55)
const out = col(340, 2, 145, 55)
const bIn = { x: 60, y: 290 } // 入力層のバイアス
const bHid = { x: 200, y: 290 } // 隠れ層のバイアス
const r = 16
</script>

<template>
  <svg viewBox="0 0 400 350" class="w-full h-full" style="font-size: 13px">
    <!-- 隠れ層の帯 -->
    <rect x="168" y="36" width="64" height="224" rx="12" :fill="tint(P.g, 0.12)" :stroke="P.g" stroke-dasharray="5 4" />

    <!-- つながり -->
    <g :stroke="P.rule" stroke-width="1.5">
      <template v-for="(a, i) in inp" :key="`ih${i}`">
        <line v-for="(b, j) in hid" :key="j" :x1="a.x + r" :y1="a.y" :x2="b.x - r" :y2="b.y" />
      </template>
      <template v-for="(a, i) in hid" :key="`ho${i}`">
        <line v-for="(b, j) in out" :key="j" :x1="a.x + r" :y1="a.y" :x2="b.x - r" :y2="b.y" />
      </template>
    </g>
    <g :stroke="tint(P.amber, 0.7)" stroke-width="1.5" stroke-dasharray="4 3">
      <line v-for="(b, j) in hid" :key="`bi${j}`" :x1="bIn.x + r" :y1="bIn.y" :x2="b.x - r" :y2="b.y" />
      <line v-for="(b, j) in out" :key="`bh${j}`" :x1="bHid.x + r" :y1="bHid.y" :x2="b.x - r" :y2="b.y" />
    </g>

    <!-- ノード -->
    <circle v-for="(n, i) in inp" :key="`i${i}`" :cx="n.x" :cy="n.y" :r="r" fill="#fff" :stroke="P.ink" stroke-width="2" />
    <circle v-for="(n, i) in hid" :key="`h${i}`" :cx="n.x" :cy="n.y" :r="r" :fill="tint(P.g, 0.25)" :stroke="P.g" stroke-width="2" />
    <circle v-for="(n, i) in out" :key="`o${i}`" :cx="n.x" :cy="n.y" :r="r" fill="#fff" :stroke="P.ink" stroke-width="2" />
    <g v-for="(b, k) in [bIn, bHid]" :key="`b${k}`">
      <circle :cx="b.x" :cy="b.y" :r="r" :fill="tint(P.amber, 0.15)" :stroke="P.amber" stroke-width="2" stroke-dasharray="4 3" />
      <text :x="b.x" :y="b.y + 5" text-anchor="middle" :fill="P.amber" style="font-weight: 700">1</text>
    </g>
    <text x="130" y="318" text-anchor="middle" :fill="P.amber" style="font-size: 11px; font-weight: 700">定数 1（バイアス用）</text>

    <!-- 層の名前 -->
    <text x="60" y="24" text-anchor="middle" :fill="P.soft" style="font-weight: 700">入力層</text>
    <text x="200" y="24" text-anchor="middle" :fill="P.g" style="font-weight: 700">隠れ層</text>
    <text x="340" y="24" text-anchor="middle" :fill="P.soft" style="font-weight: 700">出力層</text>

    <!-- 各全結合層の線の本数 ＝ パラメータ数 -->
    <text x="130" y="342" text-anchor="middle" :fill="P.soft" style="font-size: 12px">線 (3+1)×4 = 16本</text>
    <text x="270" y="342" text-anchor="middle" :fill="P.soft" style="font-size: 12px">線 (4+1)×2 = 10本</text>
  </svg>
</template>
