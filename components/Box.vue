<script setup lang="ts">
const props = withDefaults(defineProps<{
  type?: 'def' | 'key' | 'code' | 'note' | 'ex' | 'warn' | 'todo'
  title?: string
}>(), { type: 'note' })

const labels: Record<string, string> = {
  def: '定義', key: 'Key Point', code: '実装', note: '補足', ex: '演習', warn: '注意', todo: 'TODO',
}
</script>

<template>
  <div class="box" :class="`box-${props.type}`">
    <div class="box-label">{{ props.title ?? labels[props.type] }}</div>
    <div class="box-body"><slot /></div>
  </div>
</template>
