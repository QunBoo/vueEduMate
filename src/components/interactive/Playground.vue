<script setup>
import {
  computed,
  onBeforeUnmount,
  onMounted,
  reactive,
  ref,
  ref as vueRef,
  watch,
  watch as vueWatch,
} from 'vue'

import { toCode } from '@/lib/code'

const props = defineProps({
  title: { type: String, default: '试一试' },
  template: { type: String, required: true },
  script: { type: String, default: '' },
})

const templateText = ref(toCode(props.template))
const scriptText = ref(toCode(props.script))
const error = ref('')
const host = ref(null)

let sandbox = null
let createApp = null
let runToken = 0

// 带编译器的 Vue 构建单独分包，只有真的运行 playground 时才下载
async function loadCreateApp() {
  if (!createApp) {
    const mod = await import('vue/dist/vue.esm-bundler.js')
    createApp = mod.createApp
  }
  return createApp
}

const hasScript = ref(Boolean(toCode(props.script).trim()))

function describe(err) {
  if (!err) return '未知错误'
  return err.message ?? String(err)
}

function dispose() {
  if (sandbox) {
    try {
      sandbox.unmount()
    } catch {
      /* 卸载失败不影响下一次挂载 */
    }
    sandbox = null
  }
  if (host.value) host.value.innerHTML = ''
}

async function run() {
  if (!host.value) return
  error.value = ''
  const token = ++runToken

  try {
    const createAppFn = await loadCreateApp()
    if (token !== runToken) return
    dispose()

    let setupFn
    const scriptSource = scriptText.value.trim()
    if (scriptSource) {
      // 讲义里的 setup 片段省略 import，这里把常用 API 直接注入
      const factory = new Function(
        'ref',
        'reactive',
        'computed',
        'watch',
        'onMounted',
        scriptSource,
      )
      setupFn = () => factory(vueRef, reactive, computed, vueWatch, onMounted)
    }

    const instance = createAppFn({
      setup: setupFn,
      template: templateText.value,
    })
    instance.config.errorHandler = (err) => {
      error.value = describe(err)
    }
    instance.mount(host.value)
    sandbox = instance
  } catch (err) {
    error.value = describe(err)
  }
}

function reset() {
  templateText.value = toCode(props.template)
  scriptText.value = toCode(props.script)
  hasScript.value = Boolean(toCode(props.script).trim())
  error.value = ''
  run()
}

function onKeydown(event) {
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    event.preventDefault()
    run()
  }
}

watch(
  () => props.template,
  () => reset(),
)

onMounted(run)
onBeforeUnmount(dispose)
</script>

<template>
  <section class="lab">
    <header class="lab__bar">
      <span class="lab__title">{{ title }}</span>
      <span class="lab__hint">Ctrl / ⌘ + Enter 运行</span>
      <span class="lab__spacer" />
      <button type="button" class="lab__btn" @click="reset">重置</button>
      <button type="button" class="lab__btn lab__btn--run" @click="run">运行</button>
    </header>

    <div class="lab__grid">
      <div class="lab__editor">
        <label class="lab__field">
          <span class="lab__label">template</span>
          <textarea
            v-model="templateText"
            class="lab__area"
            spellcheck="false"
            rows="8"
            @keydown="onKeydown"
          />
        </label>

        <label v-if="hasScript" class="lab__field">
          <span class="lab__label">script（不需写 import）</span>
          <textarea
            v-model="scriptText"
            class="lab__area"
            spellcheck="false"
            rows="6"
            @keydown="onKeydown"
          />
        </label>
      </div>

      <div class="lab__preview">
        <span class="lab__label">预览</span>
        <div ref="host" class="lab__canvas" />
      </div>
    </div>

    <p v-if="error" class="lab__error">{{ error }}</p>
  </section>
</template>

<style scoped>
.lab {
  margin: var(--space-5) 0;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--surface);
  overflow: hidden;
}

.lab__bar {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: 6px 8px 6px 14px;
  border-bottom: 1px solid var(--line);
  background: var(--surface-muted);
}

.lab__title {
  color: var(--ink);
  font-size: var(--text-sm);
  font-weight: 600;
}

.lab__hint {
  color: var(--ink-muted);
  font-size: 11px;
}

.lab__spacer {
  flex: 1;
}

.lab__btn {
  padding: 3px 10px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink-soft);
  font-size: var(--text-xs);
  transition: border-color var(--transition), color var(--transition);
}

.lab__btn:hover {
  border-color: var(--ink-muted);
  color: var(--ink);
}

.lab__btn--run {
  border-color: var(--accent);
  background: var(--accent);
  color: #fff;
}

.lab__btn--run:hover {
  background: var(--accent-strong);
  color: #fff;
}

.lab__grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  min-height: 240px;
}

.lab__editor {
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--line);
}

.lab__field {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.lab__field + .lab__field {
  border-top: 1px solid var(--line);
}

.lab__label {
  padding: 8px 12px 2px;
  color: var(--ink-muted);
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.04em;
}

.lab__area {
  flex: 1;
  min-height: 120px;
  padding: 4px 12px 12px;
  border: 0;
  background: transparent;
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  line-height: 1.7;
  resize: vertical;
  outline: none;
  tab-size: 2;
}

.lab__preview {
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: var(--bg);
}

.lab__canvas {
  flex: 1;
  padding: 16px;
  color: var(--ink);
  font-size: var(--text-sm);
  line-height: 1.7;
}

.lab__canvas :deep(button) {
  padding: 4px 12px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-sm);
  background: var(--surface);
  font-size: var(--text-sm);
  cursor: pointer;
}

.lab__canvas :deep(ul) {
  padding-left: 18px;
  list-style: disc;
}

.lab__canvas :deep(li) {
  margin-top: 2px;
}

.lab__canvas :deep(input) {
  padding: 2px 6px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-sm);
  font-size: var(--text-sm);
}

.lab__error {
  margin: 0;
  padding: 10px 14px;
  border-top: 1px solid var(--line);
  background: var(--warn-soft);
  color: var(--warn);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  line-height: 1.6;
  white-space: pre-wrap;
}

@media (max-width: 780px) {
  .lab__grid {
    grid-template-columns: 1fr;
  }

  .lab__editor {
    border-right: 0;
    border-bottom: 1px solid var(--line);
  }
}
</style>
