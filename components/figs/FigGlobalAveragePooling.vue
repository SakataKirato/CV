<script setup lang="ts">
import { P, tint } from '../../utils/palette'

const channels = [
  { color: P.purple, depth: 2 },
  { color: P.g, depth: 1 },
  { color: P.b, depth: 0 },
]
</script>

<template>
  <svg class="gap-diagram" viewBox="0 0 480 216" role="img"
    aria-label="H×Wの特徴マップC枚をチャンネルごとに平均し、1×1の値C個にする。">
    <g v-for="{ color, depth } in channels" :key="color"
      :transform="`translate(${depth * 12}, ${-depth * 12})`">
      <rect x="60" y="54" width="100" height="100"
        :fill="tint(color, 0.18)" :stroke="color" stroke-width="1.5" />
      <rect x="341" y="91" width="26" height="26"
        :fill="tint(color, 0.18)" :stroke="color" stroke-width="1.5" />
    </g>

    <text x="252" y="86" class="label">GAP</text>
    <path d="M 204 104 H 300 M 292 99 L 300 104 L 292 109"
      fill="none" :stroke="P.soft" stroke-width="1.5" />
    <text x="252" y="127" class="detail">各マップを平均</text>

    <text x="122" y="177" class="label">入力</text>
    <text x="122" y="197" class="detail">H × W × C</text>
    <text x="366" y="177" class="label">出力</text>
    <text x="366" y="197" class="detail">1 × 1 × C</text>
  </svg>
</template>

<style scoped>
.gap-diagram {
  display: block;
  width: 100%;
  height: 294px;
  margin: 10px auto;
}
.label,
.detail {
  text-anchor: middle;
}
.label {
  fill: var(--ink);
  font-size: 13px;
  font-weight: 700;
}
.detail {
  fill: var(--ink-soft);
  font-size: 12px;
}
</style>
