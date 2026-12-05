<script setup lang="ts">
import { computed, unref } from 'vue'
import { useSlideContext } from '@slidev/client'
const { $page, $frontmatter, $nav, $slidev } = useSlideContext()
const hidden = computed(() => ['cover', 'section', 'end'].includes(unref($frontmatter)?.layout ?? (unref($page) === 1 ? 'cover' : 'default')))
</script>

<template>
  <footer v-if="!hidden" class="cv-footer">
    <span>{{ $slidev.configs.course }}</span>
    <span class="page">{{ $page }} / {{ $nav.total }}</span>
  </footer>
</template>

<style scoped>
.cv-footer {
  position: absolute; left: 3.5rem; right: 3.5rem; bottom: 0.9rem;
  display: flex; justify-content: space-between;
  font-size: 0.7rem; color: #9a9486; letter-spacing: 0.05em;
  border-top: 1px solid #e2ded4; padding-top: 0.35rem;
}
.page { font-family: var(--slidev-code-font-family); }
</style>
