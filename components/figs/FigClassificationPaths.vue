<script setup lang="ts">
import { P, tint } from '../../utils/palette'

const paths = [
  {
    title: '全結合で分類',
    color: P.b,
    nodes: [
      { x: 76, size: '32 × 32 × 3', width: 32, height: 32, sheets: 3 },
      { x: 348, size: '3,072要素', width: 8, height: 43, sheets: 1 },
      { x: 746, size: '10出力', width: 8, height: 32, sheets: 1 },
    ],
    steps: [
      { x: 210, name: 'Flatten', count: '' },
      { x: 548, name: '全結合', count: '10 × (3,072 + 1) = 30,730' },
    ],
    total: '合計 30,730個',
  },
  {
    title: '畳み込み → GAP → 全結合で分類',
    color: P.g,
    nodes: [
      { x: 76, size: '32 × 32 × 3', width: 32, height: 32, sheets: 3 },
      { x: 300, size: '32 × 32 × 64', width: 32, height: 32, sheets: 4 },
      { x: 535, size: '1 × 1 × 64', width: 8, height: 39, sheets: 1 },
      { x: 746, size: '10出力', width: 8, height: 32, sheets: 1 },
    ],
    steps: [
      { x: 187, name: '3 × 3 畳み込み', count: '64 × 3 × 3 × 3 + 64 = 1,792' },
      { x: 418, name: 'GAP', count: '' },
      { x: 640, name: '全結合', count: '10 × (64 + 1) = 650' },
    ],
    total: '合計 2,442個',
  },
]
</script>

<template>
  <svg class="classification-paths" viewBox="0 0 840 301" role="img"
    aria-label="画像を直接全結合層に入れると30,730個。畳み込みで得た特徴をGAPで平均し、全結合層で分類すると2,442個。">
    <g v-for="(path, row) in paths" :key="path.title" :transform="`translate(0, ${row * 151})`">
      <rect x="1" y="1" width="838" height="143" rx="6"
        :fill="tint(path.color, 0.05)" :stroke="tint(path.color, 0.23)" />
      <text x="18" y="28" class="heading" :fill="path.color">{{ path.title }}</text>
      <text x="818" y="28" class="heading total" :fill="path.color">{{ path.total }}</text>

      <g v-for="node in path.nodes" :key="node.x" :transform="`translate(${node.x}, 83)`">
        <rect v-for="sheet in node.sheets" :key="sheet"
          :x="-node.width / 2 + (node.sheets - sheet) * 5"
          :y="-node.height / 2 - (node.sheets - sheet) * 5"
          :width="node.width" :height="node.height" rx="1"
          :fill="tint(path.color, 0.14)" :stroke="path.color" stroke-width="1.3" />
        <text y="43" class="center" :fill="P.soft">{{ node.size }}</text>
      </g>

      <g v-for="(step, index) in path.steps" :key="step.name">
        <text :x="step.x" y="65" class="center" :fill="P.ink">{{ step.name }}</text>
        <line :x1="path.nodes[index].x + 40" y1="83"
          :x2="path.nodes[index + 1].x - 30" y2="83" :stroke="P.soft" />
        <path :transform="`translate(${path.nodes[index + 1].x - 30}, 83)`"
          d="M -6 -4 L 0 0 L -6 4" fill="none" :stroke="P.soft" />
        <text :x="step.x" y="104" class="center count" :fill="P.ink">{{ step.count }}</text>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.classification-paths {
  display: block;
  width: 100%;
  height: 322px;
  margin: 10px auto 0;
}
.heading {
  font-size: 17px;
  font-weight: 700;
}
.total {
  text-anchor: end;
}
.center {
  font-size: 14px;
  text-anchor: middle;
}
.count {
  font-size: 12.5px;
  font-variant-numeric: tabular-nums;
}
</style>
