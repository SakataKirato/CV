<script setup lang="ts">
// 画像が用意できるまでの仮の枠
withDefaults(defineProps<{ label?: string; h?: string }>(), { label: '図', h: '14rem' })
</script>

<template>
  <div class="ph" :style="{ height: h }">
    <div class="ph-icon">▦</div>
    <div>{{ label }}</div>
  </div>
</template>

<style scoped>
.ph {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 0.3rem;
  border: 2px dashed #c9c3b5; border-radius: 10px;
  color: #8a8478; font-size: 0.9rem;
  background-image:
    linear-gradient(#ece8de 1px, transparent 1px),
    linear-gradient(90deg, #ece8de 1px, transparent 1px);
  background-size: 16px 16px;
}
.ph-icon { font-size: 1.8rem; line-height: 1; }
</style>
