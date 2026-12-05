<script setup lang="ts">
// 図を大きく見せるレイアウト：image に public/ 以下のパス、caption に説明
defineProps<{ image?: string; caption?: string; source?: string }>()
</script>

<template>
  <div class="slidev-layout cv-figure">
    <div class="head"><slot /></div>
    <figure>
      <div class="fig-body">
        <slot name="figure">
          <img v-if="image" :src="image" alt="">
          <Placeholder v-else label="ここに図を配置（image: /xxx.png）" h="100%" />
        </slot>
      </div>
      <figcaption v-if="caption || source">
        {{ caption }}<span v-if="source" class="src">出典: {{ source }}</span>
      </figcaption>
    </figure>
  </div>
</template>

<style scoped>
.cv-figure { display: flex; flex-direction: column; }
.head :deep(h1) { margin-bottom: 0.8rem; }
figure { flex: 1; min-height: 0; margin: 0; display: flex; flex-direction: column; }
.fig-body { flex: 1; min-height: 0; display: flex; justify-content: center; }
.fig-body > img, .fig-body > :deep(*) { flex: 1; min-height: 0; object-fit: contain; width: 100%; }
figcaption { margin-top: 0.5rem; font-size: 0.85rem; color: var(--ink-soft); text-align: center; }
.src { margin-left: 0.8rem; opacity: 0.7; }
</style>
