<script setup>
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'

import LessonPager from '@/components/lesson/LessonPager.vue'
import {
  chapterPath,
  getChapter,
  getLesson,
  getLessonIndex,
  publishedChapters,
  sectionPath,
} from '@/content/registry'
import { getLessonView } from '@/content/views'
import { useProgressStore } from '@/stores/progress'

const route = useRoute()
const progress = useProgressStore()

const chapter = computed(() => getChapter(route.params.chapterId))
const lesson = computed(() => getLesson(chapter.value, route.params.lessonId))
const view = computed(() =>
  getLessonView(route.params.chapterId, route.params.lessonId),
)
const index = computed(() =>
  getLessonIndex(chapter.value, route.params.lessonId),
)
const total = computed(() => chapter.value?.lessons?.length ?? 0)

const done = computed(() =>
  chapter.value && lesson.value
    ? progress.isLessonDone(chapter.value.id, lesson.value.id)
    : false,
)

const chapterDone = computed(() =>
  chapter.value ? progress.isChapterDone(chapter.value) : false,
)

const prevLink = computed(() => {
  if (!chapter.value || !lesson.value) return null
  if (index.value > 0) {
    const target = chapter.value.lessons[index.value - 1]
    return {
      to: sectionPath(chapter.value, target),
      hint: '上一页',
      title: `${target.no} ${target.title}`,
    }
  }
  return {
    to: chapterPath(chapter.value),
    hint: '本章目录',
    title: `第 ${chapter.value.no} 章 · ${chapter.value.title}`,
  }
})

const nextLink = computed(() => {
  if (!chapter.value || !lesson.value) return null
  if (index.value < total.value - 1) {
    const target = chapter.value.lessons[index.value + 1]
    return {
      to: sectionPath(chapter.value, target),
      hint: '下一页',
      title: `${target.no} ${target.title}`,
    }
  }

  const chapterIndex = publishedChapters.findIndex(
    (item) => item.id === chapter.value.id,
  )
  const nextChapter = publishedChapters[chapterIndex + 1] ?? null
  if (!nextChapter) return null
  return {
    to: chapterPath(nextChapter),
    hint: '下一章',
    title: `第 ${nextChapter.no} 章 · ${nextChapter.title}`,
  }
})

watch(
  [() => route.params.chapterId, () => route.params.lessonId],
  ([chapterId, lessonId]) => {
    if (chapterId && lessonId) progress.visit(chapterId, lessonId)
  },
  { immediate: true },
)
</script>

<template>
  <article v-if="chapter && lesson" class="lesson-page">
    <header class="lesson-page__head">
      <div class="lesson-page__top">
        <RouterLink :to="chapterPath(chapter)" class="lesson-page__back">
          ← 第 {{ chapter.no }} 章 · {{ chapter.title }}
        </RouterLink>
        <span class="lesson-page__count">
          {{ index + 1 }} / {{ total }} 页
          <span v-if="chapterDone" class="lesson-page__chapter-done">本章已完成</span>
        </span>
      </div>

      <p class="lesson-page__kicker">{{ chapter.section }} · {{ lesson.no }}</p>
      <h1 class="lesson-page__question">{{ lesson.question }}</h1>
      <p class="lesson-page__meta">
        <span class="lesson-page__title">{{ lesson.title }}</span>
        <span class="lesson-page__summary">{{ lesson.summary }}</span>
      </p>
    </header>

    <div class="prose">
      <component :is="view" />
    </div>

    <footer class="lesson-page__foot">
      <button
        type="button"
        class="btn"
        :class="done ? 'is-done' : 'btn--accent'"
        @click="progress.toggleLessonDone(chapter.id, lesson.id)"
      >
        {{ done ? '本页已完成 ✓ 点此取消' : '标记本页完成' }}
      </button>

      <LessonPager :prev="prevLink" :next="nextLink" />
    </footer>
  </article>
</template>

<style scoped>
.lesson-page {
  max-width: var(--content-w);
  margin: 0 auto;
  padding: var(--space-7) var(--space-5) var(--space-8);
}

.lesson-page__head {
  padding-bottom: var(--space-5);
  margin-bottom: var(--space-6);
  border-bottom: 1px solid var(--line);
}

.lesson-page__top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
}

.lesson-page__back {
  color: var(--ink-muted);
  font-size: var(--text-sm);
  transition: color var(--transition);
}

.lesson-page__back:hover {
  color: var(--ink);
}

.lesson-page__count {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--ink-muted);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-variant-numeric: tabular-nums;
}

.lesson-page__chapter-done {
  padding: 1px 8px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent-strong);
  font-family: var(--font-sans);
}

.lesson-page__kicker {
  color: var(--accent);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.08em;
}

.lesson-page__question {
  margin-top: var(--space-2);
  color: var(--ink);
  font-size: var(--text-2xl);
  line-height: 1.4;
  letter-spacing: -0.01em;
}

.lesson-page__meta {
  margin-top: var(--space-3);
  color: var(--ink-soft);
  font-size: var(--text-base);
  line-height: 1.7;
}

.lesson-page__title {
  display: inline-block;
  margin-right: var(--space-2);
  padding: 1px 8px;
  border-radius: 999px;
  background: var(--surface-muted);
  color: var(--ink-soft);
  font-size: var(--text-xs);
}

.lesson-page__summary {
  color: var(--ink-soft);
}

.lesson-page__foot {
  margin-top: var(--space-7);
  padding-top: var(--space-5);
  border-top: 1px solid var(--line);
}

.is-done {
  border-color: var(--vue);
  background: var(--accent-soft);
  color: var(--accent-strong);
}

@media (max-width: 640px) {
  .lesson-page {
    padding: var(--space-6) var(--space-4) var(--space-7);
  }

  .lesson-page__question {
    font-size: var(--text-xl);
  }
}
</style>
