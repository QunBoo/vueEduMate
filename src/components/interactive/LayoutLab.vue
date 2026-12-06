<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  scenario: { type: String, default: 'flex' },
  title: { type: String, default: '动手调一调' },
})

const gap = ref(12)
const sidebarWidth = ref(240)
const minWidthZero = ref(true)
const direction = ref('row')
const justify = ref('flex-start')
const align = ref('stretch')
const wrap = ref(false)
const floatSide = ref('left')
const clearFix = ref(true)
const columns = ref(3)
const spanTwo = ref(true)

const stageKey = computed(
  () =>
    `${props.scenario}-${direction.value}-${justify.value}-${align.value}-${wrap.value}-${columns.value}-${spanTwo.value}-${floatSide.value}`,
)

const flexStyle = computed(() => ({
  display: 'flex',
  flexDirection: direction.value,
  justifyContent: justify.value,
  alignItems: align.value,
  flexWrap: wrap.value ? 'wrap' : 'nowrap',
  gap: `${gap.value}px`,
}))

const sidebarStyle = computed(() => ({
  width: `${sidebarWidth.value}px`,
}))

const contentStyle = computed(() => ({
  minWidth: minWidthZero.value ? '0' : 'auto',
}))

const gridStyle = computed(() => ({
  display: 'grid',
  gridTemplateColumns: `repeat(${columns.value}, minmax(0, 1fr))`,
  gap: `${gap.value}px`,
}))

const floatStyle = computed(() => ({
  float: floatSide.value,
  width: '180px',
}))

const snippet = computed(() => {
  if (props.scenario === 'sidebar') {
    return `.layout {\n  display: flex;\n}\n.sidebar {\n  flex: none;\n  width: ${sidebarWidth.value}px;\n}\n.content {\n  flex: 1;\n  min-width: ${minWidthZero.value ? '0' : 'auto'};\n}`
  }
  if (props.scenario === 'float') {
    return `.side {\n  float: ${floatSide.value};\n  width: 180px;\n}\n.footer {\n  clear: ${clearFix.value ? 'both' : 'none'};\n}`
  }
  if (props.scenario === 'grid') {
    return `.panel {\n  display: grid;\n  grid-template-columns: repeat(${columns.value}, 1fr);\n  gap: ${gap.value}px;\n}\n.wide {\n  grid-column: span ${spanTwo.value ? 2 : 1};\n}`
  }
  return `.boxes {\n  display: flex;\n  flex-direction: ${direction.value};\n  justify-content: ${justify.value};\n  align-items: ${align.value};\n  gap: ${gap.value}px;${wrap.value ? '\n  flex-wrap: wrap;' : ''}\n}`
})
</script>

<template>
  <section class="ll">
    <header class="ll__bar">
      <span class="ll__title">{{ title }}</span>
      <span class="ll__hint">改动控件，观察下面布局的过渡</span>
    </header>

    <div v-if="scenario === 'sidebar'" class="ll__controls">
      <label class="ll__control">
        <span>侧边栏宽度 {{ sidebarWidth }}px</span>
        <input v-model.number="sidebarWidth" type="range" min="140" max="340" step="10" />
      </label>
      <label class="ll__check">
        <input v-model="minWidthZero" type="checkbox" />
        <span>给内容区加 min-width: 0</span>
      </label>
    </div>

    <div v-if="scenario === 'flex'" class="ll__controls">
      <label class="ll__control">
        <span>flex-direction</span>
        <select v-model="direction">
          <option value="row">row</option>
          <option value="column">column</option>
          <option value="row-reverse">row-reverse</option>
        </select>
      </label>
      <label class="ll__control">
        <span>justify-content</span>
        <select v-model="justify">
          <option value="flex-start">flex-start</option>
          <option value="center">center</option>
          <option value="space-between">space-between</option>
          <option value="space-around">space-around</option>
          <option value="flex-end">flex-end</option>
        </select>
      </label>
      <label class="ll__control">
        <span>align-items</span>
        <select v-model="align">
          <option value="stretch">stretch</option>
          <option value="center">center</option>
          <option value="flex-start">flex-start</option>
          <option value="flex-end">flex-end</option>
        </select>
      </label>
      <label class="ll__control">
        <span>gap {{ gap }}px</span>
        <input v-model.number="gap" type="range" min="0" max="40" step="4" />
      </label>
      <label class="ll__check">
        <input v-model="wrap" type="checkbox" />
        <span>flex-wrap: wrap</span>
      </label>
    </div>

    <div v-if="scenario === 'float'" class="ll__controls">
      <label class="ll__control">
        <span>float</span>
        <select v-model="floatSide">
          <option value="left">left</option>
          <option value="right">right</option>
          <option value="none">none</option>
        </select>
      </label>
      <label class="ll__check">
        <input v-model="clearFix" type="checkbox" />
        <span>底部 clear: both</span>
      </label>
    </div>

    <div v-if="scenario === 'grid'" class="ll__controls">
      <label class="ll__control">
        <span>列数 {{ columns }}</span>
        <input v-model.number="columns" type="range" min="1" max="4" step="1" />
      </label>
      <label class="ll__control">
        <span>gap {{ gap }}px</span>
        <input v-model.number="gap" type="range" min="0" max="40" step="4" />
      </label>
      <label class="ll__check">
        <input v-model="spanTwo" type="checkbox" />
        <span>第一格跨两列</span>
      </label>
    </div>

    <div class="ll__stage">
      <div v-if="scenario === 'sidebar'" :key="stageKey" class="ll__sidebar-demo">
        <aside class="ll__side" :style="sidebarStyle">
          <p class="ll__side-title">侧边栏</p>
          <p class="ll__side-text">菜单、用户、说明</p>
        </aside>
        <main class="ll__content" :style="contentStyle">
          <p>内容区</p>
          <p class="ll__long">
            const message = '这一行很长很长，用来测试内容会不会把整页撑宽'
          </p>
        </main>
      </div>

      <div v-if="scenario === 'flex'" :key="stageKey" class="ll__flex" :style="flexStyle">
        <span v-for="n in 3" :key="n" class="ll__box" :class="'ll__box--' + n">卡片 {{ n }}</span>
        <span class="ll__box ll__box--4">卡片 4</span>
      </div>

      <div v-if="scenario === 'float'" :key="stageKey" class="ll__float">
        <aside class="ll__float-side" :style="floatStyle">浮动块</aside>
        <p class="ll__float-text">
          文字会绕着浮动块排列。下面的底栏如果没有 clear，就会钻到浮动块下面去。
        </p>
        <p class="ll__float-footer" :class="{ 'is-clear': clearFix }">底栏</p>
      </div>

      <div v-if="scenario === 'grid'" :key="stageKey" class="ll__grid" :style="gridStyle">
        <span
          v-for="n in 6"
          :key="n"
          class="ll__cell"
          :class="{ 'll__cell--wide': n === 1 && spanTwo }"
        >{{ n }}</span>
      </div>
    </div>

    <pre class="ll__code">{{ snippet }}</pre>
  </section>
</template>

<style scoped>
.ll {
  margin: var(--space-5) 0;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--surface);
  overflow: hidden;
}

.ll__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-3);
  padding: 10px 14px;
  border-bottom: 1px solid var(--line);
  background: var(--surface-muted);
}

.ll__title {
  color: var(--ink);
  font-size: var(--text-sm);
  font-weight: 600;
}

.ll__hint {
  color: var(--ink-muted);
  font-size: 11px;
}

.ll__controls {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: var(--space-3);
  padding: 12px 14px;
  border-bottom: 1px solid var(--line);
}

.ll__control {
  display: flex;
  min-width: 130px;
  flex: 1 1 130px;
  flex-direction: column;
  gap: 4px;
  color: var(--ink-soft);
  font-size: 11px;
}

.ll__control select {
  padding: 5px 8px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--surface);
  color: var(--ink);
  font-size: 12px;
}

.ll__control input[type='range'] {
  width: 100%;
  accent-color: var(--accent);
}

.ll__check {
  display: flex;
  align-items: center;
  gap: 6px;
  padding-bottom: 5px;
  color: var(--ink-soft);
  font-size: 11px;
  cursor: pointer;
}

.ll__check input {
  accent-color: var(--accent);
}

.ll__stage {
  padding: 14px;
  background: var(--bg);
  overflow-x: auto;
}

.ll__stage > div {
  animation: ll-in 280ms ease;
}

@keyframes ll-in {
  from {
    opacity: 0.35;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 侧边栏骨架 */
.ll__sidebar-demo {
  display: flex;
  min-height: 180px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--surface);
  overflow: visible;
}

.ll__side {
  flex: none;
  padding: 12px;
  background: #1d3b2e;
  color: rgba(255, 255, 255, 0.72);
  transition: width 280ms ease;
}

.ll__side-title {
  color: #fff;
  font-size: 13px;
  font-weight: 600;
}

.ll__side-text {
  margin-top: 6px;
  font-size: 11px;
  line-height: 1.6;
}

.ll__content {
  flex: 1;
  padding: 12px;
  color: var(--ink);
  font-size: 13px;
  transition: min-width 280ms ease;
}

.ll__long {
  margin-top: 10px;
  padding: 6px 8px;
  border-radius: 4px;
  background: var(--code-bg);
  font-family: var(--font-mono);
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* flex */
.ll__flex {
  min-height: 200px;
  padding: 10px;
  border: 1px dashed var(--line-strong);
  border-radius: 8px;
  background: var(--surface);
  transition: gap 220ms ease;
}

.ll__box {
  display: grid;
  place-items: center;
  min-width: 72px;
  min-height: 54px;
  padding: 8px;
  border-radius: 6px;
  color: #14301f;
  font-size: 12px;
  font-weight: 600;
}

.ll__box--1 {
  background: #cfe9da;
}

.ll__box--2 {
  background: #f0d9bf;
}

.ll__box--3 {
  background: #cfdbe9;
}

.ll__box--4 {
  background: #e9cfd9;
}

/* float */
.ll__float {
  min-height: 180px;
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--surface);
  color: var(--ink-soft);
  font-size: 13px;
  line-height: 1.7;
  overflow: hidden;
}

.ll__float-side {
  margin: 0 12px 8px 0;
  padding: 16px 10px;
  border-radius: 6px;
  background: #1d3b2e;
  color: #fff;
  font-size: 12px;
  text-align: center;
  transition: float 280ms ease;
}

.ll__float-footer {
  margin-top: 8px;
  padding: 6px 10px;
  border-radius: 6px;
  background: #e8e3d8;
  color: #6b6458;
  font-size: 12px;
}

.ll__float-footer.is-clear {
  clear: both;
  background: #cfe9da;
  color: #1d3b2e;
}

/* grid */
.ll__grid {
  min-height: 180px;
  padding: 10px;
  border: 1px dashed var(--line-strong);
  border-radius: 8px;
  background: var(--surface);
  transition: grid-template-columns 280ms ease, gap 220ms ease;
}

.ll__cell {
  display: grid;
  place-items: center;
  min-height: 60px;
  border-radius: 6px;
  background: #e6f0ea;
  color: var(--accent-strong);
  font-family: var(--font-mono);
  font-size: 13px;
  transition: grid-column 280ms ease;
}

.ll__cell--wide {
  grid-column: span 2;
}

/* 代码回显 */
.ll__code {
  margin: 0;
  padding: 12px 14px;
  border-top: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 1.7;
  overflow-x: auto;
}

@media (max-width: 780px) {
  .ll__controls {
    align-items: stretch;
  }

  .ll__control {
    flex: 1 1 100%;
  }
}
</style>

