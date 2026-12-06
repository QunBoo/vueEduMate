<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'

const props = defineProps({
  scenario: { type: String, default: 'compare' },
  title: { type: String, default: '动手试一试' },
})

/* 变量与作用域 */
const letValue = ref(1)
const scopeMessage = ref('')
const shakeKey = ref(0)

function bumpLet() {
  letValue.value += 1
  scopeMessage.value = 'let 允许重新赋值，值变成了 ' + letValue.value
}

function assignConst() {
  shakeKey.value += 1
  scopeMessage.value = 'const 不能重新赋值，浏览器会抛 TypeError'
}

function resetScope() {
  letValue.value = 1
  scopeMessage.value = ''
}

/* 箭头函数 */
const arg = ref(3)
const callCount = ref(0)
const arrowResult = computed(() => arg.value * 2)

/* 相等比较 */
const values = [
  { key: 'zero', label: '0', value: 0 },
  { key: 'strZero', label: "'0'", value: '0' },
  { key: 'null', label: 'null', value: null },
  { key: 'undefined', label: 'undefined', value: undefined },
  { key: 'false', label: 'false', value: false },
]
const left = ref('zero')
const right = ref('strZero')
const operator = ref('===')
const leftItem = computed(() => values.find((item) => item.key === left.value))
const rightItem = computed(() => values.find((item) => item.key === right.value))
const compareResult = computed(() =>
  operator.value === '==='
    ? leftItem.value.value === rightItem.value.value
    : leftItem.value.value == rightItem.value.value,
)
const compareCode = computed(
  () => `${leftItem.value.label} ${operator.value} ${rightItem.value.label}`,
)

/* 数组方法 */
const onlyPublished = ref(true)
const operation = ref('filter')
const operations = [
  { key: 'filter', label: 'filter' },
  { key: 'map', label: 'map' },
  { key: 'reduce', label: 'reduce' },
]
const courses = ref([
  { id: 1, title: 'Vue 入门', published: true, students: 120 },
  { id: 2, title: 'CSS 布局', published: true, students: 80 },
  { id: 3, title: '草稿箱', published: false, students: 0 },
])
const arrayResult = computed(() => {
  const list = onlyPublished.value
    ? courses.value.filter((course) => course.published)
    : courses.value.slice()
  if (operation.value === 'filter') return list.map((course) => course.title)
  if (operation.value === 'map')
    return list.map((course) => `${course.title} · ${course.students} 人`)
  return [`合计 ${list.reduce((sum, course) => sum + course.students, 0)} 人`]
})
const arrayKey = computed(() => `${operation.value}-${onlyPublished.value}`)

/* 异步 */
const status = ref('idle')
const shouldFail = ref(false)
const requestText = ref('还没有发请求')
let timer = null

function runRequest() {
  if (status.value === 'loading') return
  status.value = 'loading'
  requestText.value = '请求已发出，界面仍然可以操作…'
  clearTimeout(timer)
  timer = setTimeout(() => {
    status.value = shouldFail.value ? 'error' : 'success'
    requestText.value = shouldFail.value
      ? '503：服务暂时不可用，进入错误态'
      : '200：拿到 23 门课程'
  }, 900)
}

function resetAsync() {
  clearTimeout(timer)
  status.value = 'idle'
  requestText.value = '还没有发请求'
}

onBeforeUnmount(() => clearTimeout(timer))

/* 模块 */
const compiled = ref(false)
</script>

<template>
  <section class="jl">
    <header class="jl__bar">
      <span class="jl__title">{{ title }}</span>
      <span class="jl__hint">改一改条件，观察结果怎么过渡</span>
    </header>

    <div v-if="scenario === 'scope'" class="jl__stage">
      <div class="jl__vars">
        <article class="jl__var">
          <p class="jl__var-label">let count</p>
          <p class="jl__var-value">{{ letValue }}</p>
          <button type="button" class="jl__btn" @click="bumpLet">count += 1</button>
        </article>
        <article class="jl__var">
          <p class="jl__var-label">const total</p>
          <p class="jl__var-value">10</p>
          <button type="button" class="jl__btn" @click="assignConst">total = 20</button>
        </article>
      </div>
      <p v-if="scopeMessage" :key="shakeKey" class="jl__msg" :class="{ 'jl__msg--bad': shakeKey > 0 }">
        {{ scopeMessage }}
      </p>
      <button type="button" class="jl__btn jl__btn--ghost" @click="resetScope">重置</button>
    </div>

    <div v-if="scenario === 'arrow'" class="jl__stage">
      <label class="jl__field">
        <span>传入参数 {{ arg }}</span>
        <input v-model.number="arg" type="range" min="1" max="9" step="1" />
      </label>
      <p class="jl__code">const double = (n) => n * 2</p>
      <button type="button" class="jl__btn" @click="callCount += 1">调用 double({{ arg }})</button>
      <p class="jl__result" :key="callCount">{{ arrowResult }}</p>
      <p class="jl__note">第 {{ callCount }} 次调用：箭头函数没有自己的 this，取的是外层作用域。</p>
    </div>

    <div v-if="scenario === 'compare'" class="jl__stage">
      <div class="jl__compare-controls">
        <select v-model="left" class="jl__select">
          <option v-for="item in values" :key="item.key" :value="item.key">{{ item.label }}</option>
        </select>
        <select v-model="operator" class="jl__select">
          <option value="===">===</option>
          <option value="==">==</option>
        </select>
        <select v-model="right" class="jl__select">
          <option v-for="item in values" :key="item.key" :value="item.key">{{ item.label }}</option>
        </select>
      </div>
      <p class="jl__code">{{ compareCode }}</p>
      <p class="jl__result" :key="compareCode" :class="compareResult ? 'is-ok' : 'is-bad'">
        {{ compareResult ? 'true' : 'false' }}
      </p>
      <p class="jl__note">试试 0 == "0"，再换成 ===；再试试 null == undefined。</p>
    </div>

    <div v-if="scenario === 'array'" class="jl__stage">
      <div class="jl__row">
        <button
          v-for="op in operations"
          :key="op.key"
          type="button"
          class="jl__btn"
          :class="{ 'is-active': operation === op.key }"
          @click="operation = op.key"
        >{{ op.label }}</button>
        <label class="jl__check">
          <input v-model="onlyPublished" type="checkbox" />
          <span>只看已发布</span>
        </label>
      </div>
      <ul :key="arrayKey" class="jl__list">
        <li v-for="item in arrayResult" :key="item" class="jl__list-item">{{ item }}</li>
      </ul>
    </div>

    <div v-if="scenario === 'async'" class="jl__stage">
      <div class="jl__row">
        <button type="button" class="jl__btn" :disabled="status === 'loading'" @click="runRequest">
          {{ status === 'loading' ? '请求中…' : '发请求' }}
        </button>
        <label class="jl__check">
          <input v-model="shouldFail" type="checkbox" :disabled="status === 'loading'" />
          <span>模拟失败</span>
        </label>
        <button type="button" class="jl__btn jl__btn--ghost" @click="resetAsync">重置</button>
      </div>
      <div class="jl__track"><div class="jl__bar-fill" :class="{ 'is-running': status === 'loading' }" /></div>
      <p class="jl__result" :key="status" :class="status === 'error' ? 'is-bad' : 'is-ok'">
        {{ status === 'idle' ? 'ready' : status }}
      </p>
      <p class="jl__note">{{ requestText }}</p>
    </div>

    <div v-if="scenario === 'module'" class="jl__stage">
      <div class="jl__graph" :class="{ 'is-compiled': compiled }">
        <span class="jl__node">math.js<br /><small>export add</small></span>
        <span class="jl__edge">import →</span>
        <span class="jl__node">main.js<br /><small>use add</small></span>
        <span class="jl__edge">→</span>
        <span class="jl__node">App.vue<br /><small>render</small></span>
      </div>
      <button type="button" class="jl__btn" @click="compiled = !compiled">
        {{ compiled ? '断开依赖' : '连起来看看' }}
      </button>
      <p class="jl__note">每个文件是一个模块，import 只导出你明确写出的符号。</p>
    </div>
  </section>
</template>

<style scoped>
.jl {
  margin: var(--space-5) 0;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--surface);
  overflow: hidden;
}

.jl__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-3);
  padding: 10px 14px;
  border-bottom: 1px solid var(--line);
  background: var(--surface-muted);
}

.jl__title {
  color: var(--ink);
  font-size: var(--text-sm);
  font-weight: 600;
}

.jl__hint {
  color: var(--ink-muted);
  font-size: 11px;
}

.jl__stage {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  background: var(--bg);
}

.jl__vars {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.jl__var {
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--surface);
}

.jl__var-label {
  color: var(--ink-muted);
  font-family: var(--font-mono);
  font-size: 11px;
}

.jl__var-value {
  margin: 6px 0 10px;
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 24px;
  font-variant-numeric: tabular-nums;
  transition: color 200ms ease;
}

.jl__btn {
  padding: 5px 12px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink-soft);
  font-size: 12px;
  transition: border-color 160ms ease, background 160ms ease, color 160ms ease;
}

.jl__btn:hover:not(:disabled) {
  border-color: var(--accent);
  color: var(--accent-strong);
}

.jl__btn:disabled {
  opacity: 0.55;
  cursor: default;
}

.jl__btn.is-active {
  border-color: var(--accent);
  background: var(--accent-soft);
  color: var(--accent-strong);
}

.jl__btn--ghost {
  align-self: flex-start;
  border-style: dashed;
}

.jl__msg {
  margin: 0;
  padding: 8px 10px;
  border-radius: 6px;
  background: var(--surface);
  color: var(--ink-soft);
  font-size: 12px;
  line-height: 1.6;
  animation: jl-in 220ms ease;
}

.jl__msg--bad {
  background: #fdeceb;
  color: #a83226;
  animation: jl-shake 320ms ease;
}

@keyframes jl-shake {
  0%,
  100% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(-4px);
  }
  75% {
    transform: translateX(4px);
  }
}

@keyframes jl-in {
  from {
    opacity: 0.4;
    transform: translateY(3px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.jl__field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  color: var(--ink-soft);
  font-size: 12px;
}

.jl__field input[type='range'] {
  accent-color: var(--accent);
}

.jl__code {
  margin: 0;
  padding: 8px 10px;
  border-radius: 6px;
  background: var(--surface);
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 12px;
  overflow-x: auto;
}

.jl__result {
  display: inline-block;
  align-self: flex-start;
  min-width: 48px;
  margin: 0;
  padding: 5px 14px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent-strong);
  font-family: var(--font-mono);
  font-size: 14px;
  text-align: center;
  animation: jl-pop 260ms ease;
}

.jl__result.is-bad {
  background: #fdeceb;
  color: #a83226;
}

@keyframes jl-pop {
  from {
    opacity: 0.3;
    transform: scale(0.92);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.jl__note {
  margin: 0;
  color: var(--ink-muted);
  font-size: 11px;
  line-height: 1.6;
}

.jl__compare-controls,
.jl__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.jl__select {
  padding: 5px 8px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--surface);
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 12px;
}

.jl__check {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--ink-soft);
  font-size: 11px;
  cursor: pointer;
}

.jl__check input {
  accent-color: var(--accent);
}

.jl__list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.jl__list-item {
  padding: 7px 10px;
  border-radius: 6px;
  background: var(--surface);
  color: var(--ink-soft);
  font-family: var(--font-mono);
  font-size: 12px;
  animation: jl-in 220ms ease;
}

.jl__track {
  height: 6px;
  border-radius: 999px;
  background: var(--surface-muted);
  overflow: hidden;
}

.jl__bar-fill {
  width: 100%;
  height: 100%;
  border-radius: 999px;
  background: var(--accent-soft);
  transition: background 200ms ease;
}

.jl__bar-fill.is-running {
  width: 32%;
  background: var(--accent);
  animation: jl-loading 900ms ease-in-out infinite;
}

@keyframes jl-loading {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(320%);
  }
}

.jl__graph {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.jl__node {
  padding: 8px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--surface);
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 1.5;
  transition: border-color 220ms ease, background 220ms ease, transform 220ms ease;
}

.jl__node small {
  color: var(--ink-muted);
  font-size: 10px;
}

.jl__edge {
  color: var(--ink-muted);
  font-family: var(--font-mono);
  font-size: 11px;
  opacity: 0.35;
  transform: scaleX(0.7);
  transition: opacity 240ms ease, transform 240ms ease, color 240ms ease;
}

.jl__graph.is-compiled .jl__node {
  border-color: var(--accent);
  background: var(--accent-soft);
}

.jl__graph.is-compiled .jl__edge {
  color: var(--accent);
  opacity: 1;
  transform: scaleX(1);
}

@media (max-width: 640px) {
  .jl__vars {
    grid-template-columns: 1fr;
  }
}
</style>

