<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import { chapterPath, sections } from '@/content/registry'
import { useProgressStore } from '@/stores/progress'

const route = useRoute()
const progress = useProgressStore()

const activeId = computed(() => route.params.chapterId ?? null)
</script>

<template>
  <aside class="sidebar">
    <RouterLink to="/" class="brand">
      <span class="brand__mark" aria-hidden="true">V</span>
      <span class="brand__text">
        <strong>EduMate</strong>
        <small>给后端人的 Vue 实战课</small>
      </span>
    </RouterLink>

    <section class="progress" aria-label="学习进度">
      <div class="progress__meta">
        <span>学习进度</span>
        <span class="progress__count">{{ progress.doneCount }} / {{ progress.total }} 页</span>
      </div>
      <div
        class="progress__track"
        role="progressbar"
        :aria-valuenow="progress.percent"
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <div class="progress__bar" :style="{ width: progress.percent + '%' }" />
      </div>
    </section>

    <nav class="nav">
      <div v-for="section in sections" :key="section.title" class="nav__group">
        <p class="nav__section">{{ section.title }}</p>
        <ul>
          <li v-for="chapter in section.chapters" :key="chapter.id">
            <RouterLink
              v-if="chapter.status === 'published'"
              :to="chapterPath(chapter)"
              class="nav__item"
              :class="{ 'is-active': activeId === chapter.id }"
            >
              <span class="nav__no">{{ chapter.no }}</span>
              <span class="nav__label">{{ chapter.title }}</span>
              <span v-if="progress.isChapterDone(chapter)" class="nav__done" aria-label="已完成">✓</span>
            </RouterLink>

            <span v-else class="nav__item nav__item--locked" aria-disabled="true">
              <span class="nav__no">{{ chapter.no }}</span>
              <span class="nav__label">{{ chapter.title }}</span>
              <span class="nav__soon">待建设</span>
            </span>
          </li>
        </ul>
      </div>
    </nav>

    <p class="sidebar__foot">
      纯静态站点 · 无需后端 · 进度存在本地
      <RouterLink to="/lab" class="sidebar__lab">组件试用页</RouterLink>
    </p>
  </aside>
</template>

<style scoped>
.sidebar {
  position: fixed;
  inset: 0 auto 0 0;
  z-index: 50;
  width: var(--sidebar-w);
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  padding: var(--space-5) var(--space-4) var(--space-6);
  border-right: 1px solid var(--line);
  background: var(--surface);
  overflow-y: auto;
}

/* 品牌 */
.brand {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: 0 var(--space-2);
}

.brand__mark {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: var(--radius-md);
  background: var(--accent);
  color: #fff;
  font-weight: 700;
  font-size: var(--text-lg);
  line-height: 1;
}

.brand__text {
  display: flex;
  flex-direction: column;
  line-height: 1.3;
}

.brand__text strong {
  font-size: var(--text-base);
  letter-spacing: -0.01em;
}

.brand__text small {
  color: var(--ink-muted);
  font-size: var(--text-xs);
}

/* 进度 */
.progress {
  padding: var(--space-3) var(--space-3);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--bg);
}

.progress__meta {
  display: flex;
  justify-content: space-between;
  color: var(--ink-muted);
  font-size: var(--text-xs);
}

.progress__count {
  font-variant-numeric: tabular-nums;
}

.progress__track {
  height: 5px;
  margin-top: var(--space-2);
  border-radius: 999px;
  background: var(--line);
  overflow: hidden;
}

.progress__bar {
  height: 100%;
  border-radius: 999px;
  background: var(--vue);
  transition: width 320ms ease;
}

/* 目录 */
.nav {
  flex: 1;
}

.nav__group + .nav__group {
  margin-top: var(--space-5);
}

.nav__section {
  padding: 0 var(--space-3);
  margin-bottom: var(--space-2);
  color: var(--ink-muted);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.08em;
}

.nav__item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: 7px var(--space-3);
  border-radius: var(--radius-sm);
  color: var(--ink-soft);
  font-size: var(--text-sm);
  line-height: 1.4;
  transition: background var(--transition), color var(--transition);
}

.nav__item:hover {
  background: var(--surface-muted);
  color: var(--ink);
}

.nav__item.is-active {
  background: var(--accent-soft);
  color: var(--accent-strong);
  font-weight: 600;
}

.nav__item--locked {
  color: var(--ink-muted);
  cursor: default;
}

.nav__item--locked:hover {
  background: none;
  color: var(--ink-muted);
}

.nav__no {
  flex: none;
  width: 18px;
  color: var(--ink-muted);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-variant-numeric: tabular-nums;
}

.is-active .nav__no {
  color: var(--accent);
}

.nav__label {
  flex: 1;
  min-width: 0;
}

.nav__done {
  flex: none;
  color: var(--vue);
  font-size: var(--text-sm);
  font-weight: 700;
}

.nav__soon {
  flex: none;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--surface-muted);
  font-size: 10px;
  letter-spacing: 0.04em;
}

.sidebar__foot {
  padding: 0 var(--space-3);
  color: var(--ink-muted);
  font-size: 11px;
  line-height: 1.6;
}

.sidebar__lab {
  display: block;
  color: var(--ink-muted);
  text-decoration: underline;
  text-decoration-color: var(--line-strong);
  text-underline-offset: 2px;
}

.sidebar__lab:hover {
  color: var(--ink-soft);
}

@media (max-width: 960px) {
  .sidebar {
    transform: translateX(-100%);
    transition: transform 220ms ease;
    box-shadow: var(--shadow-md);
  }

  .sidebar.is-open {
    transform: translateX(0);
  }
}
</style>
