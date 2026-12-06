<script setup>
const vueDemo = `import { ref } from 'vue'

const count = ref(0)
const double = computed(() => count.value * 2)

// 模板里自动解包，不用写 .value
`

const javaSide = `List<String> names = users.stream()
    .filter(u -> u.isActive())
    .map(User::getName)
    .toList();

System.out.println(names);`

const jsSide = `const names = users
  .filter((user) => user.active)
  .map((user) => user.name)

console.log(names)`

const playgroundTemplate = `<button @click="count++">
  点我：{{ count }}
</button>
<p>两倍：{{ double }}</p>`

const playgroundScript = `const count = ref(0)
const double = computed(() => count.value * 2)
return { count, double }`

const staticTemplate = `<ul>
  <li v-for="item in ['a', 'b', 'c']" :key="item">{{ item }}</li>
</ul>`

const blankCode = `.content {\n  ___: 1;\n  ___: 0;\n}`

const buggyCode = `.card {
  width: 300px;
  padding: 24px;
  box-sizing: content-box;
  border: 1px solid #ddd;
}

.card__title {
  font-size: 20px;
  color: #999 !impotant;
}`

const longLine = `const message = '这一行很长很长，用来验证横向滚动是否正常，不该把整个页面撑破，也不该换行显示。'`
</script>

<template>
  <article class="lab-page">
    <header class="lab-page__head">
      <p class="lab-page__kicker">内部页面 · 不对外</p>
      <h1 class="lab-page__title">互动组件试用页</h1>
      <p class="lab-page__lead">
        每个组件都在三种状态下过一遍：正常输入、空输入、错误输入。正文用的组件和这里完全同一份。
      </p>
    </header>

    <section class="lab-page__section">
      <h2>CodeBlock</h2>
      <p class="lab-page__note">语法高亮、行号、复制、长行横向滚动。</p>
      <CodeBlock title="Counter.vue" lang="vue" :code="vueDemo" />
      <div class="lab-page__stack">
        <CodeBlock title="超长单行" lang="javascript" :code="longLine" />
        <CodeBlock title="空内容" lang="css" code="" />
      </div>
    </section>

    <section class="lab-page__section">
      <h2>DualCode</h2>
      <p class="lab-page__note">左右对照，窄屏自动堆叠。</p>
      <DualCode
        left-label="Java"
        left-lang="java"
        :left-code="javaSide"
        right-label="JavaScript"
        right-lang="javascript"
        :right-code="jsSide"
      />
    </section>

    <section class="lab-page__section">
      <h2>Playground</h2>
      <p class="lab-page__note">带 setup 片段；改完点运行或按 Ctrl + Enter。</p>
      <Playground
        title="计数器"
        :template="playgroundTemplate"
        :script="playgroundScript"
      />
      <Playground title="只有模板" :template="staticTemplate" />
    </section>

    <section class="lab-page__section">
      <h2>FillBlank</h2>
      <p class="lab-page__note">两个空、大小写与空格容错、看答案后仍可重填。</p>
      <FillBlank
        title="让内容区吃掉剩余宽度"
        code=".content {\n  ___: 1;\n  ___: 0;\n}"
        :answers="['flex', 'min-width']"
        hint="填属性名"
      />
    </section>

    <section class="lab-page__section">
      <h2>BugHunt</h2>
      <p class="lab-page__note">点了检查之后：绿=找对，橙=漏掉，红=误选。</p>
      <BugHunt
        title="这两处会出问题"
        lang="css"
        :code="buggyCode"
        :buggy-lines="[4, 9]"
        explain="第 4 行 content-box 让 width 不含 padding，卡片实际比 300px 宽；第 9 行 !impotant 拼错了，整条声明会被浏览器丢弃。"
      />
    </section>

    <section class="lab-page__section">
      <h2>Quiz</h2>
      <Quiz
        question="下面哪一项会让 .content 溢出容器？"
        :options="['flex: 1', 'min-width: 0', 'box-sizing: content-box', 'display: flex']"
        :answer="2"
        explain="content-box 下 width 只算内容区，padding 会额外撑开盒子。"
      />
      <Quiz
        question="哪些说法是对的？（多选）"
        :options="[
          'const 声明的对象内容不可修改',
          '比较相等优先用 ===',
          'fetch 遇到 500 会直接抛异常',
        ]"
        :answer="[1]"
        explain="const 只锁定引用；fetch 只在网络层失败时 reject，HTTP 错误码需要自己检查 res.ok。"
      />
    </section>
  </article>
</template>

<style scoped>
.lab-page {
  max-width: var(--content-w);
  margin: 0 auto;
  padding: var(--space-7) var(--space-5) var(--space-8);
}

.lab-page__head {
  padding-bottom: var(--space-5);
  margin-bottom: var(--space-5);
  border-bottom: 1px solid var(--line);
}

.lab-page__kicker {
  color: var(--warn);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.08em;
}

.lab-page__title {
  margin-top: var(--space-2);
  font-size: var(--text-2xl);
  letter-spacing: -0.02em;
}

.lab-page__lead {
  margin-top: var(--space-2);
  color: var(--ink-soft);
  font-size: var(--text-sm);
  line-height: 1.8;
}

.lab-page__section + .lab-page__section {
  margin-top: var(--space-7);
  padding-top: var(--space-5);
  border-top: 1px solid var(--line);
}

.lab-page__section h2 {
  font-size: var(--text-lg);
  color: var(--ink);
}

.lab-page__note {
  margin: var(--space-2) 0 var(--space-3);
  color: var(--ink-muted);
  font-size: var(--text-sm);
}

.lab-page__stack {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin-top: var(--space-3);
}

@media (max-width: 640px) {
  .lab-page {
    padding: var(--space-6) var(--space-4) var(--space-7);
  }
}
</style>
