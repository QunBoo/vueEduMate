<script setup>
import { computed, ref } from 'vue'

import { toCode } from '@/lib/code'
import { highlight } from '@/lib/highlight'

const props = defineProps({
  code: { type: String, default: '' },
  lang: { type: String, default: 'text' },
  title: { type: String, default: '' },
  lineNumbers: { type: Boolean, default: true },
})

const source = computed(() => toCode(props.code))
const rowCount = computed(() => source.value.split('\n').length)
const gutter = computed(() =>
  Array.from({ length: rowCount.value }, (_, index) => index + 1).join('\n'),
)
const html = computed(() => highlight(source.value, props.lang))
const copied = ref(false)

let timer = null

async function copy() {
  try {
    await navigator.clipboard.writeText(source.value)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => (copied.value = false), 1600)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <figure class="code">
    <figcaption class="code__bar">
      <span class="code__title">{{ title || lang }}</span>
      <button type="button" class="code__copy" @click="copy">
        {{ copied ? '已复制' : '复制' }}
      </button>
    </figcaption>

    <div class="code__body">
      <pre v-if="lineNumbers" class="code__gutter" aria-hidden="true">{{ gutter }}</pre>
      <pre class="code__pre"><code v-html="html" /></pre>
    </div>
  </figure>
</template>

<style scoped>
.code {
  margin: 0;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--surface);
  overflow: hidden;
}

.code__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: 6px 10px 6px 14px;
  border-bottom: 1px solid var(--line);
  background: var(--surface-muted);
}

.code__title {
  color: var(--ink-muted);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  letter-spacing: 0.02em;
}

.code__copy {
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  color: var(--ink-muted);
  font-size: var(--text-xs);
  transition: color var(--transition), background var(--transition);
}

.code__copy:hover {
  background: var(--surface);
  color: var(--ink);
}

.code__body {
  display: flex;
  overflow-x: auto;
}

.code__gutter,
.code__pre {
  margin: 0;
  padding: 14px 0;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  line-height: 1.7;
  tab-size: 2;
}

.code__gutter {
  position: sticky;
  left: 0;
  flex: none;
  padding-left: 14px;
  padding-right: 12px;
  border-right: 1px solid var(--line);
  background: var(--surface);
  color: var(--line-strong);
  text-align: right;
  user-select: none;
}

.code__pre {
  flex: 1;
  padding-left: 14px;
  padding-right: 16px;
  color: var(--ink);
  white-space: pre;
}
</style>
