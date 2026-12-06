<script setup>
import { computed } from 'vue'

import CodeBlock from './CodeBlock.vue'
import { toCode } from '@/lib/code'

const props = defineProps({
  leftLabel: { type: String, default: '后端写法' },
  leftLang: { type: String, default: 'text' },
  leftCode: { type: String, default: '' },
  rightLabel: { type: String, default: '前端写法' },
  rightLang: { type: String, default: 'text' },
  rightCode: { type: String, default: '' },
})

const panes = computed(() => [
  {
    label: props.leftLabel,
    lang: props.leftLang,
    code: toCode(props.leftCode),
  },
  {
    label: props.rightLabel,
    lang: props.rightLang,
    code: toCode(props.rightCode),
  },
])
</script>

<template>
  <div class="dual" role="group" aria-label="后端写法与前端写法对照">
    <div v-for="pane in panes" :key="pane.label" class="dual__pane">
      <p class="dual__label">{{ pane.label }}</p>
      <CodeBlock :code="pane.code" :lang="pane.lang" :line-numbers="false" />
    </div>
  </div>
</template>

<style scoped>
.dual {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3);
  margin: var(--space-5) 0;
}

.dual__pane {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  min-width: 0;
}

.dual__label {
  color: var(--ink-muted);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.06em;
}

@media (max-width: 780px) {
  .dual {
    grid-template-columns: 1fr;
  }
}
</style>
