<script setup>
import { computed, ref } from 'vue'

import { toCode } from '@/lib/code'

const props = defineProps({
  title: { type: String, default: '填空' },
  hint: { type: String, default: '把下划线处补全' },
  code: { type: String, required: true },
  answers: { type: Array, required: true },
})

const segments = computed(() => toCode(props.code).split('___'))
const values = ref(props.answers.map(() => ''))
const checked = ref(false)
const revealed = ref(false)

function normalize(text) {
  return String(text)
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/["“”]/g, "'")
    .replace(/;$/, '')
    .toLowerCase()
}

const results = computed(() =>
  props.answers.map((answer, index) => normalize(values.value[index]) === normalize(answer)),
)

const allCorrect = computed(() => results.value.every(Boolean))
const wrongCount = computed(() => results.value.filter((item) => !item).length)

function check() {
  checked.value = true
  revealed.value = false
}

function reveal() {
  values.value = props.answers.slice()
  revealed.value = true
  checked.value = true
}

function reset() {
  values.value = props.answers.map(() => '')
  checked.value = false
  revealed.value = false
}

function widthOf(index) {
  const answer = String(props.answers[index] ?? '')
  return `${Math.max(6, answer.length + 2)}ch`
}

function stateOf(index) {
  if (!checked.value) return ''
  return results.value[index] ? 'is-ok' : 'is-bad'
}
</script>

<template>
  <section class="exercise">
    <header class="exercise__head">
      <span class="exercise__tag">填空</span>
      <span class="exercise__title">{{ title }}</span>
      <span class="exercise__hint">{{ hint }}</span>
    </header>

    <div class="exercise__body">
      <pre class="blank__code"><template v-for="(segment, index) in segments" :key="index"><span>{{ segment }}</span><input
          v-if="index < segments.length - 1"
          v-model="values[index]"
          class="blank__input"
          :class="stateOf(index)"
          :style="{ width: widthOf(index) }"
          :aria-label="`第 ${index + 1} 个空`"
          spellcheck="false"
          autocomplete="off"
          @keydown.enter.prevent="check"
        /></template></pre>
    </div>

    <footer class="exercise__foot">
      <span
        class="exercise__msg"
        :class="{
          'exercise__msg--ok': checked && allCorrect,
          'exercise__msg--bad': checked && !allCorrect,
          'exercise__msg--muted': !checked,
        }"
      >
        <template v-if="!checked">共 {{ answers.length }} 个空，填完点「检查」</template>
        <template v-else-if="allCorrect && revealed">答案已展示，试着不看答案再填一次</template>
        <template v-else-if="allCorrect">全部正确</template>
        <template v-else>还有 {{ wrongCount }} 个空不对，再想想</template>
      </span>

      <div class="exercise__actions">
        <button type="button" class="btn btn--sm" @click="reveal">看答案</button>
        <button type="button" class="btn btn--sm" @click="reset">重填</button>
        <button type="button" class="btn btn--sm btn--accent" @click="check">检查</button>
      </div>
    </footer>
  </section>
</template>

<style scoped>
.blank__code {
  margin: 0;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  line-height: 2;
  white-space: pre-wrap;
  color: var(--ink);
}

.blank__input {
  min-width: 6ch;
  padding: 0 6px;
  border: 0;
  border-bottom: 1.5px dashed var(--line-strong);
  border-radius: 3px 3px 0 0;
  background: var(--surface-muted);
  color: var(--accent-strong);
  font-family: var(--font-mono);
  font-size: inherit;
  line-height: 1.6;
  text-align: center;
  outline: none;
  transition: background var(--transition), border-color var(--transition);
}

.blank__input:focus {
  border-bottom-color: var(--accent);
  background: var(--accent-soft);
}

.blank__input.is-ok {
  border-bottom-color: var(--vue);
  background: var(--accent-soft);
}

.blank__input.is-bad {
  border-bottom-color: #c0392b;
  background: #fdeceb;
  color: #a83226;
}
</style>
