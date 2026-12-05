<script setup lang="ts">
defineProps<{
  course?: string
  lecture?: string | number
  instructor?: string
  date?: string
  label?: string
}>()
</script>

<template>
  <div class="slidev-layout cv-cover">
    <div class="grid-bg" />
    <div class="corner"><Bayer :n="6" :size="16" /></div>

    <div class="content">
      <div class="kicker">{{ course }}</div>
      <div v-if="lecture" class="lecture-no">{{ label ?? 'Lecture' }} {{ String(lecture).padStart(2, '0') }}</div>
      <div class="title"><slot /></div>
      <div class="meta">
        <span v-if="instructor">{{ instructor }}</span>
        <span v-if="instructor && date" class="dot">·</span>
        <span v-if="date">{{ date }}</span>
      </div>
    </div>

    <div class="rgb-bar"><i /><i /><i /></div>
  </div>
</template>

<style scoped>
.cv-cover { position: relative; overflow: hidden; display: flex; align-items: center; padding: 0 5rem; }
.grid-bg {
  position: absolute; inset: 0;
  background-image:
    linear-gradient(#e8e4d9 1px, transparent 1px),
    linear-gradient(90deg, #e8e4d9 1px, transparent 1px);
  background-size: 28px 28px;
  mask-image: linear-gradient(120deg, transparent 35%, black 100%);
}
.corner { position: absolute; top: 3rem; right: 4rem; }
.content { position: relative; max-width: 78%; }
.lecture-no {
  margin-top: 1.2rem;
  font-family: var(--slidev-code-font-family);
  font-size: 1rem; color: var(--ch-b); font-weight: 600;
}
.title :deep(h1) {
  font-size: 3rem; line-height: 1.25; margin: 0.4rem 0 0.8rem; padding: 0;
}
.title :deep(h1)::after { display: none; }
.title :deep(p) { font-size: 1.3rem; color: var(--ink-soft); margin: 0; }
.meta { margin-top: 2.4rem; font-size: 1rem; color: var(--ink-soft); }
.dot { margin: 0 0.6rem; }
.rgb-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 8px; display: flex; }
.rgb-bar i { flex: 1; }
.rgb-bar i:nth-child(1) { background: var(--ch-r); }
.rgb-bar i:nth-child(2) { background: var(--ch-g); }
.rgb-bar i:nth-child(3) { background: var(--ch-b); }
</style>
