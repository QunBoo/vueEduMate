<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  question: { type: String, required: true },
  options: { type: Array, required: true },
  answer: { type: [Number, Array], required: true },
  explain: { type: String, default: '' },
})

const correctAnswers = computed(() =>
  Array.isArray(props.answer) ? props.answer : [props.answer],
)
const multiple = computed(() => Array.isArray(props.answer))

const picked = ref([])
const submitted = ref(false)

const isRight = computed(
  () =>
    picked.value.length === correctAnswers.value.length &&
    picked.value.every((item) => correctAnswers.value.includes(item)),
)

function toggle(index) {
  if (submitted.value) return
  if (multiple.value) {
    picked.value = picked.value.includes(index)
      ? picked.value.filter((item) => item !== index)
      : [...picked.value, index]
  } else {
    picked.value = [index]
  }
}

function optionState(index) {
  if (!submitted.value) return picked.value.includes(index) ? 'is-picked' : ''
  const correct = correctAnswers.value.includes(index)
  if (correct) return picked.value.includes(index) ? 'is-ok' : 'is-missed'
  return picked.value.includes(index) ? 'is-bad' : ''
}

function submit() {
  if (picked.value.length === 0) return
  submitted.value = true
}

function retry() {
  picked.value = []
  submitted.value = false
}
</script>

<template>
  <section class="exercise">
    <header class="exercise__head">
      <span class="exercise__tag">{{ multiple ? '多选' : '单选' }}</span>
      <span class="exercise__title">{{ question }}</span>
    </header>

    <div class="exercise__body">
      <button
        v-for="(option, index) in options"
        :key="index"
        type="button"
        class="quiz__option"
        :class="optionState(index)"
        :aria-pressed="picked.includes(index)"
        @click="toggle(index)"
      >
        <span class="quiz__mark">{{ String.fromCharCode(65 + index) }}</span>
        <span class="quiz__text">{{ option }}</span>
      </button>
    </div>

    <footer class="exercise__foot">
      <span
        class="exercise__msg"
        :class="{
          'exercise__msg--ok': submitted && isRight,
          'exercise__msg--bad': submitted && !isRight,
          'exercise__msg--muted': !submitted,
        }"
      >
        <template v-if="!submitted">选完点「提交」</template>
        <template v-else-if="isRight">答对了</template>
        <template v-else>不对，看看下面的解析</template>
      </span>

      <div class="exercise__actions">
        <button v-if="submitted" type="button" class="btn btn--sm" @click="retry">再试</button>
        <button v-else type="button" class="btn btn--sm btn--accent" @click="submit">提交</button>
      </div>
    </footer>

    <p v-if="submitted && explain" class="exercise__note">{{ explain }}</p>
  </section>
</template>

<style scoped>
.quiz__option {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  width: 100%;
  padding: 9px 12px;
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  background: var(--surface);
  color: var(--ink-soft);
  font-size: var(--text-sm);
  line-height: 1.65;
  text-align: left;
  transition: border-color var(--transition), background var(--transition);
}

.quiz__option + .quiz__option {
  margin-top: 8px;
}

.quiz__option:hover {
  border-color: var(--line-strong);
  background: var(--surface-muted);
}

.quiz__mark {
  flex: none;
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  margin-top: 2px;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  color: var(--ink-muted);
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 1;
}

.quiz__option.is-picked {
  border-color: var(--accent);
  background: var(--accent-soft);
  color: var(--ink);
}

.quiz__option.is-picked .quiz__mark {
  border-color: var(--accent);
  background: var(--accent);
  color: #fff;
}

.quiz__option.is-ok {
  border-color: var(--vue);
  background: #e7f5ec;
  color: var(--ink);
}

.quiz__option.is-ok .quiz__mark {
  border-color: var(--vue);
  background: var(--vue);
  color: #fff;
}

.quiz__option.is-missed {
  border-color: #d68910;
  border-style: dashed;
  background: #fdf3e3;
}

.quiz__option.is-bad {
  border-color: #c0392b;
  background: #fdeceb;
}

.quiz__option.is-bad .quiz__mark {
  border-color: #c0392b;
  color: #c0392b;
}
</style>
