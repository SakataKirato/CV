<script setup lang="ts">
defineProps<{ no?: string | number }>()
</script>

<template>
  <div class="slidev-layout cv-section">
    <div class="no">{{ no !== undefined ? String(no).padStart(2, '0') : '' }}</div>
    <div class="body"><slot /></div>
  </div>
</template>

<style scoped>
.cv-section {
  background: var(--ink); color: var(--paper);
  display: flex; align-items: center; gap: 3rem; padding: 0 5rem;
}
.no {
  font-size: 8rem; font-weight: 700; line-height: 1;
  background: linear-gradient(180deg, var(--ch-r), var(--ch-g) 50%, var(--ch-b));
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.body :deep(h1) { font-size: 2.6rem; color: var(--paper); margin: 0; padding: 0; }
.body :deep(h1)::after { display: none; }
.body :deep(p) { color: #aab0bf; font-size: 1.2rem; margin-top: 0.6rem; }
</style>
