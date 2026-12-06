<script setup>
import { computed, ref } from 'vue'

import { toCode } from '@/lib/code'
import { highlight } from '@/lib/highlight'

const props = defineProps({
  title: { type: String, default: '找茬' },
  hint: { type: String, default: '点出你认为有问题的行，可以多选' },
  code: { type: String, required: true },
  lang: { type: String, default: 'text' },
  buggyLines: { type: Array, required: true },
  explain: { type: String, default: '' },
})

const lines = computed(() =>
  toCode(props.code)
    .split('\n')
    .map((text, index) => ({
      no: index + 1,
      html: highlight(text, props.lang) || '&nbsp;',
    })),
)

const picked = ref(new Set())
const checked = ref(false)

const hitCount = computed(
  () => props.buggyLines.filter((no) => picked.value.has(no)).length,
)
const missedCount = computed(() => props.buggyLines.length - hitCount.value)
const falseCount = computed(
  () => [...picked.value].filter((no) => !props.buggyLines.includes(no)).length,
)
const allHit = computed(() => missedCount.value === 0 && falseCount.value === 0)

function toggle(no) {
  if (checked.value) return
  const next = new Set(picked.value)
  if (next.has(no)) next.delete(no)
  else next.add(no)
  picked.value = next
}

function lineState(no) {
  if (!checked.value) return picked.value.has(no) ? 'is-picked' : ''
  const buggy = props.buggyLines.includes(no)
  if (buggy && picked.value.has(no)) return 'is-hit'
  if (buggy) return 'is-missed'
  return picked.value.has(no) ? 'is-false' : ''
}

function check() {
  if (picked.value.size === 0) return
  checked.value = true
}

function retry() {
  checked.value = false
  picked.value = new Set()
}
</script>

<template>
  <section class="exercise">
    <header class="exercise__head">
      <span class="exercise__tag">找茬</span>
      <span class="exercise__title">{{ title }}</span>
      <span class="exercise__hint">{{ hint }}</span>
    </header>

    <div class="exercise__body hunt">
      <div
        v-for="line in lines"
        :key="line.no"
        class="hunt__line"
        :class="lineState(line.no)"
        role="button"
        tabindex="0"
        :aria-pressed="picked.has(line.no)"
        @click="toggle(line.no)"
        @keydown.enter.prevent="toggle(line.no)"
        @keydown.space.prevent="toggle(line.no)"
      >
        <span class="hunt__no">{{ line.no }}</span>
        <span class="hunt__text" v-html="line.html" />
      </div>
    </div>

    <footer class="exercise__foot">
      <span
        class="exercise__msg"
        :class="{
          'exercise__msg--ok': checked && allHit,
          'exercise__msg--bad': checked && !allHit,
          'exercise__msg--muted': !checked,
        }"
      >
        <template v-if="!checked">已选 {{ picked.size }} 行</template>
        <template v-else-if="allHit">全部找对</template>
        <template v-else>漏了 {{ missedCount }} 行，选错 {{ falseCount }} 行</template>
      </span>

      <div class="exercise__actions">
        <button v-if="checked" type="button" class="btn btn--sm" @click="retry">重来</button>
        <button v-else type="button" class="btn btn--sm btn--accent" @click="check">检查</button>
      </div>
    </footer>

    <p v-if="checked && explain" class="exercise__note">{{ explain }}</p>
  </section>
</template>

<style scoped>
.hunt {
  padding: 8px 0;
  overflow-x: auto;
}

.hunt__line {
  display: flex;
  gap: var(--space-3);
  padding: 1px 14px;
  border-left: 2px solid transparent;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  line-height: 1.85;
  cursor: pointer;
  transition: background var(--transition), border-color var(--transition);
}

.hunt__line:hover {
  background: var(--surface-muted);
}

.hunt__no {
  flex: none;
  width: 18px;
  color: var(--line-strong);
  text-align: right;
  user-select: none;
}

.hunt__text {
  white-space: pre-wrap;
  word-break: break-word;
}

.hunt__line.is-picked {
  border-left-color: var(--accent);
  background: var(--accent-soft);
}

.hunt__line.is-hit {
  border-left-color: var(--vue);
  background: #e7f5ec;
}

.hunt__line.is-missed {
  border-left-color: #d68910;
  background: #fdf3e3;
}

.hunt__line.is-false {
  border-left-color: #c0392b;
  background: #fdeceb;
}
</style>
