<script setup>
const stats = [
  { label: '课程总数', value: '23', note: '本月新增 4 门' },
  { label: '在读学员', value: '1,284', note: '较上周 +3.2%' },
  { label: '本周新增报名', value: '96', note: '转化率 12.4%' },
  { label: '待批改作业', value: '12', note: '其中 3 份超时' },
]

const recent = [
  { title: 'Vue 3 组件化实战', teacher: '林岚', status: '已发布', students: 218, updatedAt: '今天 10:24' },
  { title: 'CSS 布局从零到一', teacher: '周野', status: '已发布', students: 176, updatedAt: '昨天 18:10' },
  { title: 'JavaScript 异步精讲', teacher: '林岚', status: '草稿', students: 0, updatedAt: '昨天 09:42' },
  { title: 'TypeScript 类型基础', teacher: '陈默', status: '已发布', students: 143, updatedAt: '11 月 24 日' },
  { title: 'Vite 构建原理', teacher: '周野', status: '草稿', students: 0, updatedAt: '11 月 22 日' },
]
</script>

<template>
  <div class="dash">
    <header class="dash__head">
      <div>
        <h1 class="dash__title">概览</h1>
        <p class="dash__lead">
          这是 EduAdmin 的起点：一个侧边栏、一个顶栏、一块内容区。后续章节会往这里加路由、接口和表格。
        </p>
      </div>
      <button type="button" class="dash__btn">新建课程</button>
    </header>

    <section class="stats">
      <article v-for="item in stats" :key="item.label" class="stat">
        <p class="stat__label">{{ item.label }}</p>
        <p class="stat__value">{{ item.value }}</p>
        <p class="stat__note">{{ item.note }}</p>
      </article>
    </section>

    <section class="panel">
      <header class="panel__head">
        <h2 class="panel__title">最近更新</h2>
        <span class="panel__hint">数据暂时写死在组件里，第 8 章换成接口</span>
      </header>

      <div class="table">
        <div class="table__row table__row--head">
          <span>课程</span>
          <span>讲师</span>
          <span>状态</span>
          <span class="table__num">学员</span>
          <span>更新时间</span>
        </div>

        <div v-for="course in recent" :key="course.title" class="table__row">
          <span class="table__title">{{ course.title }}</span>
          <span>{{ course.teacher }}</span>
          <span>
            <span class="pill" :class="course.status === '已发布' ? 'pill--ok' : 'pill--draft'">
              {{ course.status }}
            </span>
          </span>
          <span class="table__num">{{ course.students }}</span>
          <span class="table__muted">{{ course.updatedAt }}</span>
        </div>
      </div>
    </section>

    <p class="dash__foot">
      路由与状态已经接上：点侧边栏切页面，登录用户存在 Pinia 里。第 8 章开始把写死的数据换成 mock 接口。
    </p>
  </div>
</template>

<style scoped>
.dash {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  max-width: 1080px;
}

.dash__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-4);
}

.dash__title {
  font-size: 22px;
  letter-spacing: -0.01em;
}

.dash__lead {
  max-width: 620px;
  margin-top: var(--space-2);
  color: var(--ink-soft);
  font-size: 13px;
  line-height: 1.7;
}

.dash__btn {
  padding: 8px 16px;
  border: 1px solid var(--primary);
  border-radius: 8px;
  background: var(--primary);
  color: #fff;
  font-size: 13px;
}

.dash__btn:hover {
  background: var(--primary-strong);
}

.stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-4);
}

.stat {
  padding: var(--space-4);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
}

.stat__label {
  color: var(--ink-muted);
  font-size: 12px;
}

.stat__value {
  margin-top: var(--space-2);
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 24px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.stat__note {
  margin-top: 2px;
  color: var(--ink-muted);
  font-size: 12px;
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
  grid-template-columns: minmax(0, 2.2fr) 0.9fr 0.9fr 0.7fr 1fr;
  align-items: center;
  gap: var(--space-3);
  min-width: 620px;
  padding: 11px var(--space-4);
  border-bottom: 1px solid var(--line);
  font-size: 13px;
}

.table__row:last-child {
  border-bottom: 0;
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

.dash__foot {
  color: var(--ink-muted);
  font-size: 12px;
}

@media (max-width: 1100px) {
  .stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .stats {
    grid-template-columns: 1fr;
  }
}
</style>
