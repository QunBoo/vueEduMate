<script setup>
import { computed } from 'vue'

import {
  chapterPath,
  chapters,
  getLesson,
  isPagedChapter,
  publishedChapters,
  sectionPath,
} from '@/content/registry'
import { useProgressStore } from '@/stores/progress'

const progress = useProgressStore()

const resume = computed(() => {
  const last = chapters.find((chapter) => chapter.id === progress.lastVisited)
  if (last && last.status === 'published') {
    if (isPagedChapter(last) && progress.lastLesson?.chapterId === last.id) {
      const lesson = getLesson(last, progress.lastLesson.lessonId)
      if (lesson) {
        return { path: sectionPath(last, lesson), chapter: last }
      }
    }
    return { path: chapterPath(last), chapter: last }
  }
  const first = publishedChapters[0] ?? null
  return first ? { path: chapterPath(first), chapter: first } : null
})

const ctaText = computed(() =>
  progress.lastVisited ? '继续上次的章节' : '从第 0 章开始',
)

const features = [
  {
    title: '用你已经会的东西解释新东西',
    body: '每个概念先给一个后端类比，再明确指出哪里不能类比——比类本身更重要。',
  },
  {
    title: '一个项目从头长到尾',
    body: '不是一堆零散 demo。同一个后台项目 EduAdmin，从空目录一路长到能上线。',
  },
  {
    title: '边看边改，不是边看边忘',
    body: '讲义里嵌了可编辑的 playground、填空和找茬练习，报错就报在代码旁边。',
  },
]
</script>

<template>
  <div class="home">
    <section class="hero">
      <p class="hero__eyebrow">Vue 3 · 从后端视角入门</p>
      <h1 class="hero__title">先建立心智模型，<br />再写第一行前端代码</h1>
      <p class="hero__lead">
        这门课面向有 C、Python、Java 基础、但前端薄弱的开发者。十三个章节围绕同一个后台管理项目展开，
        每一章都在给同一个项目加零件，而不是给你一堆互不相干的例子。
      </p>

      <div class="hero__actions">
        <RouterLink v-if="resume" :to="resume.path" class="btn btn--accent">
          {{ ctaText }}
        </RouterLink>
        <a href="#roadmap" class="btn">查看完整路线</a>
      </div>

      <ul class="hero__meta">
        <li>纯静态，不需要起后端</li>
        <li>进度自动保存在本地</li>
        <li>每章约 20 分钟</li>
      </ul>
    </section>

    <section class="features">
      <article v-for="feature in features" :key="feature.title" class="feature">
        <h2 class="feature__title">{{ feature.title }}</h2>
        <p class="feature__body">{{ feature.body }}</p>
      </article>
    </section>

    <section id="roadmap" class="roadmap">
      <header class="roadmap__head">
        <h2 class="roadmap__title">课程路线</h2>
        <p class="roadmap__note">
          已完成 {{ progress.doneCount }} / {{ progress.total }} 页。灰底的章节还在建设，
          会按顺序开放。
        </p>
      </header>

      <ol class="roadmap__list">
        <li v-for="chapter in chapters" :key="chapter.id">
          <RouterLink
            v-if="chapter.status === 'published'"
            :to="chapterPath(chapter)"
            class="row row--link"
          >
            <span class="row__no">{{ chapter.no }}</span>
            <span class="row__body">
              <span class="row__title">
                {{ chapter.title }}
                <span v-if="chapter.lessons" class="row__pages">
                  {{ chapter.lessons.length }} 页
                </span>
                <span v-if="progress.isChapterDone(chapter)" class="row__done">✓ 已完成</span>
              </span>
              <span class="row__summary">{{ chapter.summary }}</span>
            </span>
            <span class="row__section">{{ chapter.section }}</span>
          </RouterLink>

          <div v-else class="row row--locked">
            <span class="row__no">{{ chapter.no }}</span>
            <span class="row__body">
              <span class="row__title">{{ chapter.title }}</span>
              <span class="row__summary">{{ chapter.summary }}</span>
            </span>
            <span class="tag">待建设</span>
          </div>
        </li>
      </ol>
    </section>

    <footer class="home__foot">
      <p>EduMate · 讲义由 Vue 3 自己渲染，你读到什么，源码就在这个仓库里。</p>
    </footer>
  </div>
</template>

<style scoped>
.home {
  max-width: 1120px;
  margin: 0 auto;
  padding: var(--space-7) var(--space-6) var(--space-8);
}

/* 首屏 */
.hero {
  padding-bottom: var(--space-7);
  border-bottom: 1px solid var(--line);
}

.hero__eyebrow {
  color: var(--accent);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.1em;
}

.hero__title {
  margin-top: var(--space-3);
  font-size: clamp(28px, 4vw, 44px);
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.hero__lead {
  max-width: 620px;
  margin-top: var(--space-4);
  color: var(--ink-soft);
  font-size: var(--text-lg);
  line-height: 1.75;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-5);
}

.hero__meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
  margin-top: var(--space-5);
  color: var(--ink-muted);
  font-size: var(--text-sm);
}

.hero__meta li {
  position: relative;
  padding-left: var(--space-4);
}

.hero__meta li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--vue);
  transform: translateY(-50%);
}

/* 设计原则 */
.features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-4);
  padding: var(--space-6) 0;
  border-bottom: 1px solid var(--line);
}

.feature {
  padding: var(--space-4);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--surface);
}

.feature__title {
  font-size: var(--text-base);
  line-height: 1.5;
  color: var(--ink);
}

.feature__body {
  margin-top: var(--space-2);
  color: var(--ink-soft);
  font-size: var(--text-sm);
  line-height: 1.75;
}

/* 路线图 */
.roadmap {
  padding: var(--space-6) 0 var(--space-5);
}

.roadmap__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
}

.roadmap__title {
  font-size: var(--text-xl);
  color: var(--ink);
}

.roadmap__note {
  color: var(--ink-muted);
  font-size: var(--text-sm);
}

.row {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-3);
  border-radius: var(--radius-md);
  border-bottom: 1px solid var(--line);
}

.row--link:hover {
  background: var(--surface);
  border-color: var(--line-strong);
}

.row__no {
  flex: none;
  width: 24px;
  padding-top: 2px;
  color: var(--ink-muted);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-variant-numeric: tabular-nums;
}

.row__body {
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  gap: 2px;
}

.row__title {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--ink);
  font-size: var(--text-base);
  font-weight: 500;
}

.row__done {
  color: var(--accent);
  font-size: var(--text-xs);
  font-weight: 600;
}

.row__pages {
  color: var(--ink-muted);
  font-family: var(--font-mono);
  font-size: 11px;
}

.row__summary {
  color: var(--ink-muted);
  font-size: var(--text-sm);
  line-height: 1.6;
}

.row__section {
  flex: none;
  padding-top: 3px;
  color: var(--ink-muted);
  font-size: var(--text-xs);
}

.row--locked .row__title {
  color: var(--ink-soft);
}

.row--locked .row__summary {
  opacity: 0.75;
}

.home__foot {
  margin-top: var(--space-5);
  padding-top: var(--space-4);
  border-top: 1px solid var(--line);
  color: var(--ink-muted);
  font-size: var(--text-xs);
}

@media (max-width: 820px) {
  .home {
    padding: var(--space-6) var(--space-4) var(--space-7);
  }

  .features {
    grid-template-columns: 1fr;
  }

  .row__section {
    display: none;
  }
}
</style>
