<script setup>
import { computed, watch } from 'vue'
import { storeToRefs } from 'pinia'

import { courses } from '@/data/courses'
import { useCourseStore } from '@/stores/course'

const courseStore = useCourseStore()
const { keyword, status, page, size } = storeToRefs(courseStore)

const filtered = computed(() => {
  const word = keyword.value.trim().toLowerCase()
  return courses.filter((course) => {
    const hitWord =
      !word ||
      course.title.toLowerCase().includes(word) ||
      course.teacher.toLowerCase().includes(word) ||
      course.category.toLowerCase().includes(word)
    const hitStatus = status.value === 'all' || course.status === status.value
    return hitWord && hitStatus
  })
})

const pages = computed(() => Math.max(1, Math.ceil(filtered.value.length / size.value)))

const paged = computed(() =>
  filtered.value.slice((page.value - 1) * size.value, page.value * size.value),
)

const rangeText = computed(() => {
  if (filtered.value.length === 0) return '0 条'
  const start = (page.value - 1) * size.value + 1
  const end = Math.min(page.value * size.value, filtered.value.length)
  return `${start}–${end} / 共 ${filtered.value.length} 门`
})

watch([keyword, status], () => {
  page.value = 1
})

watch(pages, (total) => {
  if (page.value > total) page.value = total
})
</script>

<template>
  <div class="courses">
    <header class="courses__head">
      <div>
        <h1 class="courses__title">课程管理</h1>
        <p class="courses__lead">
          筛选条件存在 Pinia 里，搜索与分页由计算属性推导。数据暂时来自本地数组，
          第 8 章会换成 mock 接口。
        </p>
      </div>
      <button type="button" class="courses__btn">新建课程</button>
    </header>

    <section class="filters">
      <label class="filters__field filters__field--grow">
        <span class="filters__label">搜索</span>
        <input
          v-model="keyword"
          class="filters__input"
          type="search"
          placeholder="课程名 / 讲师 / 分类"
        />
      </label>

      <label class="filters__field">
        <span class="filters__label">状态</span>
        <select v-model="status" class="filters__input">
          <option value="all">全部</option>
          <option value="已发布">已发布</option>
          <option value="草稿">草稿</option>
        </select>
      </label>

      <button type="button" class="filters__reset" @click="courseStore.resetFilters()">
        重置筛选
      </button>
    </section>

    <section class="panel">
      <header class="panel__head">
        <h2 class="panel__title">课程列表</h2>
        <span class="panel__hint">{{ rangeText }}</span>
      </header>

      <div class="table">
        <div class="table__row table__row--head">
          <span>课程</span>
          <span>分类</span>
          <span>讲师</span>
          <span>状态</span>
          <span class="table__num">学员</span>
          <span>更新时间</span>
        </div>

        <div v-for="course in paged" :key="course.id" class="table__row">
          <span class="table__title">{{ course.title }}</span>
          <span class="table__muted">{{ course.category }}</span>
          <span>{{ course.teacher }}</span>
          <span>
            <span class="pill" :class="course.status === '已发布' ? 'pill--ok' : 'pill--draft'">
              {{ course.status }}
            </span>
          </span>
          <span class="table__num">{{ course.students }}</span>
          <span class="table__muted">{{ course.updatedAt }}</span>
        </div>

        <p v-if="paged.length === 0" class="empty">
          没有符合条件的课程。换个关键字，或者点「重置筛选」。
        </p>
      </div>

      <footer class="pager">
        <button
          type="button"
          class="pager__btn"
          :disabled="page <= 1"
          @click="page -= 1"
        >
          上一页
        </button>
        <span class="pager__info">第 {{ page }} / {{ pages }} 页</span>
        <button
          type="button"
          class="pager__btn"
          :disabled="page >= pages"
          @click="page += 1"
        >
          下一页
        </button>
      </footer>
    </section>
  </div>
</template>

<style scoped>
.courses {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  max-width: 1120px;
}

.courses__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-4);
}

.courses__title {
  font-size: 22px;
  letter-spacing: -0.01em;
}

.courses__lead {
  max-width: 640px;
  margin-top: var(--space-2);
  color: var(--ink-soft);
  font-size: 13px;
  line-height: 1.7;
}

.courses__btn {
  padding: 8px 16px;
  border: 1px solid var(--primary);
  border-radius: 8px;
  background: var(--primary);
  color: #fff;
  font-size: 13px;
}

.courses__btn:hover {
  background: var(--primary-strong);
}

.filters {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: var(--space-3);
  padding: var(--space-4);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
}

.filters__field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.filters__field--grow {
  flex: 1;
  min-width: 200px;
}

.filters__label {
  color: var(--ink-muted);
  font-size: 12px;
}

.filters__input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--bg);
  font-size: 13px;
  outline: none;
}

.filters__input:focus {
  border-color: var(--primary);
  background: var(--surface);
}

.filters__reset {
  padding: 8px 14px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--surface);
  color: var(--ink-soft);
  font-size: 13px;
}

.filters__reset:hover {
  border-color: var(--primary);
  color: var(--primary-strong);
}

.panel {
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  overflow: hidden;
}

.panel__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-2);
  padding: var(--space-4);
  border-bottom: 1px solid var(--line);
}

.panel__title {
  font-size: 15px;
}

.panel__hint {
  color: var(--ink-muted);
  font-size: 12px;
}

.table {
  overflow-x: auto;
}

.table__row {
  display: grid;
  grid-template-columns: minmax(0, 2fr) 0.9fr 0.8fr 0.9fr 0.6fr 1.1fr;
  align-items: center;
  gap: var(--space-3);
  min-width: 720px;
  padding: 11px var(--space-4);
  border-bottom: 1px solid var(--line);
  font-size: 13px;
}

.table__row--head {
  background: var(--bg);
  color: var(--ink-muted);
  font-size: 12px;
}

.table__title {
  min-width: 0;
  overflow: hidden;
  color: var(--ink);
  font-weight: 500;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.table__num {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.table__muted {
  color: var(--ink-muted);
}

.pill {
  display: inline-block;
  padding: 1px 8px;
  border-radius: 999px;
  font-size: 12px;
}

.pill--ok {
  background: var(--primary-soft);
  color: var(--primary-strong);
}

.pill--draft {
  background: #f3f0e8;
  color: #8a7340;
}

.empty {
  padding: 32px var(--space-4);
  color: var(--ink-muted);
  font-size: 13px;
  text-align: center;
}

.pager {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border-top: 1px solid var(--line);
}

.pager__btn {
  padding: 5px 12px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink-soft);
  font-size: 12px;
}

.pager__btn:hover:not(:disabled) {
  border-color: var(--primary);
  color: var(--primary-strong);
}

.pager__btn:disabled {
  opacity: 0.45;
  cursor: default;
}

.pager__info {
  color: var(--ink-muted);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

@media (max-width: 860px) {
  .filters {
    align-items: stretch;
  }

  .filters__field,
  .filters__field--grow {
    flex: 1 1 100%;
  }

  .filters__reset {
    align-self: flex-start;
  }
}
</style>
