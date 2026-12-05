<script setup lang="ts">
// 全結合層の復習：入力3個 ＋ バイアス → 出力2個。y1 につながる線（重み）を強調する
// 重みの添字は（出力, 入力）の順：w_{j,i} は入力 i → 出力 j
// バイアスは値が常に 1 のノードとして描く。各出力へ伸びる線の重みが、その出力のバイアス b1, b2（線の本数 ＝ パラメータ数）
// 文字サイズは font-size 属性ではなく style で指定する（ページのCSSに上書きされるため）
import { P, tint } from '../../utils/palette'

const inputs = [70, 135, 200].map((y, i) => ({ x: 70, y, sub: i + 1 }))
const bias = { x: 70, y: 275 }
const outputs = [130, 210].map((y, j) => ({ x: 310, y, sub: j + 1 }))
const sources = [...inputs.map(i => ({ ...i, bias: false })), { ...bias, sub: 0, bias: true }]
const r = 20
// 重みラベルの位置（入力から 38% の地点）
const at = (a: { x: number; y: number }, b: { x: number; y: number }, t = 0.38) =>
  ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
</script>

<template>
  <svg viewBox="0 0 400 360" class="w-full h-full" style="font-size: 15px">
    <!-- y2 へのつながり（灰色） -->
    <line v-for="s in sources" :key="`g${s.sub}`" :x1="s.x + r" :y1="s.y" :x2="outputs[1].x - r" :y2="outputs[1].y"
      :stroke="s.bias ? tint(P.amber, 0.6) : P.rule" stroke-width="2" :stroke-dasharray="s.bias ? '5 4' : undefined" />
    <!-- y1 へのつながり（青で強調） -->
    <line v-for="s in sources" :key="`b${s.sub}`" :x1="s.x + r" :y1="s.y" :x2="outputs[0].x - r" :y2="outputs[0].y"
      :stroke="s.bias ? P.amber : P.b" stroke-width="2.5" :stroke-dasharray="s.bias ? '5 4' : undefined" />

    <!-- 重みのラベル -->
    <g v-for="i in inputs" :key="`w${i.sub}`">
      <rect :x="at(i, outputs[0]).x + 4" :y="at(i, outputs[0]).y - 25" width="40" height="20" rx="4" :fill="P.paper" />
      <text :x="at(i, outputs[0]).x + 8" :y="at(i, outputs[0]).y - 10" :fill="P.b" style="font-weight: 700; font-style: italic">
        w<tspan dy="4" style="font-size: 11px">1,{{ i.sub }}</tspan>
      </text>
    </g>
    <g v-for="i in inputs" :key="`v${i.sub}`">
      <rect :x="at(i, outputs[1], 0.22).x - 2" :y="at(i, outputs[1], 0.22).y + 2" width="36" height="18" rx="4" :fill="P.paper" />
      <text :x="at(i, outputs[1], 0.22).x" :y="at(i, outputs[1], 0.22).y + 16" :fill="P.soft" style="font-size: 13px; font-weight: 700; font-style: italic">
        w<tspan dy="3" style="font-size: 10px">2,{{ i.sub }}</tspan>
      </text>
    </g>
    <rect :x="at(bias, outputs[0], 0.5).x - 4" :y="at(bias, outputs[0], 0.5).y - 2" width="26" height="20" rx="4" :fill="P.paper" />
    <text :x="at(bias, outputs[0], 0.5).x" :y="at(bias, outputs[0], 0.5).y + 13" :fill="P.amber" style="font-weight: 700; font-style: italic">
      b<tspan dy="4" style="font-size: 11px">1</tspan>
    </text>

    <rect :x="at(bias, outputs[1], 0.5).x - 4" :y="at(bias, outputs[1], 0.5).y + 2" width="26" height="20" rx="4" :fill="P.paper" />
    <text :x="at(bias, outputs[1], 0.5).x" :y="at(bias, outputs[1], 0.5).y + 17" :fill="tint(P.amber, 0.8)" style="font-weight: 700; font-style: italic">
      b<tspan dy="4" style="font-size: 11px">2</tspan>
    </text>

    <!-- 入力ノード -->
    <g v-for="i in inputs" :key="`n${i.sub}`">
      <circle :cx="i.x" :cy="i.y" :r="r" fill="#fff" :stroke="P.ink" stroke-width="2" />
      <text :x="i.x - 7" :y="i.y + 5" :fill="P.ink" style="font-style: italic">
        x<tspan dy="4" style="font-size: 11px">{{ i.sub }}</tspan>
      </text>
    </g>

    <!-- バイアスノード（値は常に 1） -->
    <circle :cx="bias.x" :cy="bias.y" :r="r" :fill="tint(P.amber, 0.15)" :stroke="P.amber" stroke-width="2" stroke-dasharray="4 3" />
    <text :x="bias.x" :y="bias.y + 5" text-anchor="middle" :fill="P.amber" style="font-weight: 700">1</text>
    <text :x="bias.x" :y="bias.y + r + 18" text-anchor="middle" :fill="P.amber" style="font-size: 12px; font-weight: 700">定数 1（バイアス用）</text>

    <!-- 出力ノード -->
    <g v-for="o in outputs" :key="`o${o.sub}`">
      <circle :cx="o.x" :cy="o.y" :r="r" :fill="o.sub === 1 ? tint(P.b, 0.15) : '#fff'"
        :stroke="o.sub === 1 ? P.b : P.ink" stroke-width="2" />
      <text :x="o.x - 7" :y="o.y + 5" :fill="o.sub === 1 ? P.b : P.ink" style="font-style: italic; font-weight: 700">
        y<tspan dy="4" style="font-size: 11px">{{ o.sub }}</tspan>
      </text>
    </g>

    <!-- 層の名前 -->
    <text x="70" y="36" text-anchor="middle" :fill="P.soft" style="font-size: 13px; font-weight: 700">入力</text>
    <text x="310" y="36" text-anchor="middle" :fill="P.soft" style="font-size: 13px; font-weight: 700">出力</text>

    <!-- 数え方 -->
    <rect x="20" y="322" width="360" height="32" rx="6" :fill="tint(P.r, 0.08)" />
    <text x="200" y="343" text-anchor="middle" :fill="P.ink" style="font-size: 13px">
      線 8本 ＝ パラメータ 8個（重み 6 ＋ バイアス 2）
    </text>
  </svg>
</template>
