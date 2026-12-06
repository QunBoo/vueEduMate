<script setup>
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'

import ChapterPager from '@/components/lesson/ChapterPager.vue'
import {
  getChapter,
  getNeighbors,
  isPagedChapter,
  sectionPath,
} from '@/content/registry'
import { chapterViews } from '@/content/views'
import { useProgressStore } from '@/stores/progress'

const route = useRoute()
const progress = useProgressStore()

const chapterId = computed(() => route.params.chapterId)
const chapter = computed(() => getChapter(chapterId.value))
const paged = computed(() => isPagedChapter(chapter.value))
const view = computed(() => chapterViews.get(chapterId.value))
const neighbors = computed(() => getNeighbors(chapterId.value))
const done = computed(() =>
  chapter.value ? progress.isChapterDone(chapter.value) : false,
)

const doneLessons = computed(() =>
  chapter.value ? progress.chapterDoneCount(chapter.value) : 0,
)

const nextLesson = computed(() => {
  if (!paged.value) return null
  const lessons = chapter.value.lessons
  return (
    lessons.find((lesson) => !progress.isLessonDone(chapter.value.id, lesson.id)) ??
    lessons[0] ??
    null
  )
})

const startText = computed(() => {
  if (doneLessons.value === 0) return '从第一页开始'
  if (doneLessons.value >= chapter.value.lessons.length) return '重新浏览'
  return `继续第 ${doneLessons.value + 1} 页`
})

const progressPercent = computed(() =>
  paged.value && chapter.value.lessons.length
    ? Math.round((doneLessons.value / chapter.value.lessons.length) * 100)
    : 0,
)

watch(
  chapterId,
  (id) => {
    if (id) progress.visit(id)
  },
  { immediate: true },
)
</script>

<template>
  <article v-if="chapter" class="chapter">
    <header class="chapter__head">
      <RouterLink to="/" class="chapter__back">← 课程首页</RouterLink>
      <p class="chapter__kicker">{{ chapter.section }} · 第 {{ chapter.no }} 章</p>
      <h1 class="chapter__title">{{ chapter.title }}</h1>
      <p class="chapter__summary">{{ chapter.summary }}</p>
    </header>

    <template v-if="paged">
      <section class="overview">
        <div class="overview__bar">
          <div class="overview__meta">
            <span>{{ doneLessons }} / {{ chapter.lessons.length }} 页已完成</span>
            <span>{{ progressPercent }}%</span>
          </div>
          <div class="overview__track">
            <div class="overview__fill" :style="{ width: progressPercent + '%' }" />
          </div>
        </div>

        <RouterLink v-if="nextLesson" :to="sectionPath(chapter, nextLesson)" class="overview__cta">
          <span class="overview__cta-text">{{ startText }}</span>
          <span class="overview__cta-question">{{ nextLesson.question }}</span>
        </RouterLink>
      </section>

      <section class="lessons" aria-label="本章小节">
        <p class="lessons__note">
          一章拆成多页：每页先抛一个问题，再动手解决。点开任一页即可学习。
        </p>
        <ol class="lessons__list">
          <li v-for="lesson in chapter.lessons" :key="lesson.id">
            <RouterLink
              :to="sectionPath(chapter, lesson)"
              class="lesson"
              :class="{ 'lesson--done': progress.isLessonDone(chapter.id, lesson.id) }"
            >
              <span class="lesson__no">{{ lesson.no }}</span>
              <span class="lesson__body">
                <span class="lesson__title">{{ lesson.title }}</span>
                <span class="lesson__question">{{ lesson.question }}</span>
                <span class="lesson__summary">{{ lesson.summary }}</span>
              </span>
              <span class="lesson__state">
                {{ progress.isLessonDone(chapter.id, lesson.id) ? '✓ 已完成' : '开始 →' }}
              </span>
            </RouterLink>
          </li>
        </ol>
      </section>

      <ChapterPager :prev="neighbors.prev" :next="neighbors.next" />
    </template>

    <template v-else>
      <div class="prose">
        <component :is="view" />
      </div>

      <footer class="chapter__foot">
        <button
          type="button"
          class="btn"
          :class="done ? 'is-done' : 'btn--accent'"
          @click="progress.toggleDone(chapter.id)"
        >
          {{ done ? '已完成 ✓ 点此取消' : '标记本章完成' }}
        </button>

        <ChapterPager :prev="neighbors.prev" :next="neighbors.next" />
      </footer>
    </template>
  </article>
</template>

<style scoped>
.chapter {
  max-width: var(--content-w);
  margin: 0 auto;
  padding: var(--space-7) var(--space-5) var(--space-8);
}

.chapter__head {
  padding-bottom: var(--space-5);
  margin-bottom: var(--space-6);
  border-bottom: 1px solid var(--line);
}

.chapter__back {
  display: inline-block;
  margin-bottom: var(--space-4);
  color: var(--ink-muted);
  font-size: var(--text-sm);
  transition: color var(--transition);
}

.chapter__back:hover {
  color: var(--ink);
}

.chapter__kicker {
  color: var(--accent);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.08em;
}

.chapter__title {
  margin-top: var(--space-2);
  font-size: var(--text-3xl);
  line-height: 1.25;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.chapter__summary {
  margin-top: var(--space-3);
  color: var(--ink-soft);
  font-size: var(--text-lg);
  line-height: 1.7;
}

.overview {
  margin-bottom: var(--space-6);
}

.overview__bar {
  padding: var(--space-4);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--surface);
}

.overview__meta {
  display: flex;
  justify-content: space-between;
  color: var(--ink-muted);
  font-size: var(--text-xs);
  font-variant-numeric: tabular-nums;
}

.overview__track {
  height: 4px;
  margin-top: var(--space-2);
  border-radius: 999px;
  background: var(--surface-muted);
  overflow: hidden;
}

.overview__fill {
  height: 100%;
  border-radius: 999px;
  background: var(--accent);
  transition: width 240ms ease;
}

.overview__cta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: var(--space-3);
  padding: var(--space-4);
  border: 1px solid var(--accent);
  border-radius: var(--radius-md);
  background: var(--accent-soft);
  transition: transform var(--transition), border-color var(--transition);
}

.overview__cta:hover {
  transform: translateY(-1px);
  border-color: var(--accent-strong);
}

.overview__cta-text {
  color: var(--accent-strong);
  font-size: var(--text-sm);
  font-weight: 600;
}

.overview__cta-question {
  color: var(--ink);
  font-size: var(--text-base);
  line-height: 1.6;
}

.lessons__note {
  margin-bottom: var(--space-3);
  color: var(--ink-muted);
  font-size: var(--text-xs);
}

.lessons__list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  list-style: none;
  padding: 0;
}

.lesson {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-4);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--surface);
  transition: border-color var(--transition), transform var(--transition);
}

.lesson:hover {
  border-color: var(--line-strong);
  transform: translateY(-1px);
}

.lesson--done {
  background: var(--accent-soft);
  border-color: #cfe2d7;
}

.lesson__no {
  flex: none;
  width: 32px;
  color: var(--ink-muted);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-variant-numeric: tabular-nums;
}

.lesson__body {
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  gap: 2px;
}

.lesson__title {
  color: var(--ink);
  font-size: var(--text-sm);
  font-weight: 600;
}

.lesson__question {
  color: var(--ink);
  font-size: var(--text-base);
  line-height: 1.55;
}

.lesson__summary {
  color: var(--ink-muted);
  font-size: var(--text-xs);
  line-height: 1.6;
}

.lesson__state {
  flex: none;
  align-self: center;
  color: var(--accent);
  font-size: var(--text-xs);
  white-space: nowrap;
}

.chapter__foot {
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
  .chapter {
    padding: var(--space-6) var(--space-4) var(--space-7);
  }

  .chapter__title {
    font-size: var(--text-2xl);
  }

  .chapter__summary {
    font-size: var(--text-base);
  }

  .lesson__state {
    display: none;
  }
}
</style>
