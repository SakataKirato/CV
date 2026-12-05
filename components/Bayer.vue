<script setup lang="ts">
// ベイヤー配列（RGGB）の装飾
withDefaults(defineProps<{ n?: number; size?: number }>(), { n: 4, size: 14 })
const color = (r: number, c: number) =>
  r % 2 === 0 ? (c % 2 === 0 ? 'var(--ch-r)' : 'var(--ch-g)')
              : (c % 2 === 0 ? 'var(--ch-g)' : 'var(--ch-b)')
</script>

<template>
  <div class="bayer" :style="{ gridTemplateColumns: `repeat(${n}, ${size}px)` }">
    <template v-for="r in n" :key="r">
      <span v-for="c in n" :key="c"
        :style="{ width: `${size}px`, height: `${size}px`, background: color(r - 1, c - 1) }" />
    </template>
  </div>
</template>

<style scoped>
.bayer { display: grid; gap: 3px; }
.bayer span { border-radius: 2px; opacity: 0.85; }
</style>
