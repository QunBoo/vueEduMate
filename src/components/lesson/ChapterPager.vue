<script setup>
import { chapterPath } from '@/content/registry'

defineProps({
  prev: { type: Object, default: null },
  next: { type: Object, default: null },
})
</script>

<template>
  <nav class="pager" aria-label="章节翻页">
    <RouterLink
      v-if="prev"
      :to="chapterPath(prev)"
      class="pager__link pager__link--prev"
    >
      <span class="pager__hint">← 上一章</span>
      <span class="pager__title">{{ prev.no }} · {{ prev.title }}</span>
    </RouterLink>

    <RouterLink
      v-if="next"
      :to="chapterPath(next)"
      class="pager__link pager__link--next"
    >
      <span class="pager__hint">下一章 →</span>
      <span class="pager__title">{{ next.no }} · {{ next.title }}</span>
    </RouterLink>
  </nav>
</template>

<style scoped>
.pager {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3);
  margin-top: var(--space-6);
}

.pager__link {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--surface);
  transition: border-color var(--transition), transform var(--transition);
}

.pager__link:hover {
  border-color: var(--line-strong);
  transform: translateY(-1px);
}

.pager__link--next {
  text-align: right;
  grid-column: 2;
}

.pager__hint {
  color: var(--ink-muted);
  font-size: var(--text-xs);
}

.pager__title {
  color: var(--ink);
  font-size: var(--text-sm);
  font-weight: 500;
}

@media (max-width: 640px) {
  .pager {
    grid-template-columns: 1fr;
  }

  .pager__link--next {
    grid-column: 1;
  }
}
</style>
