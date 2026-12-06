import { defineAsyncComponent } from 'vue'

/**
 * 讲义是用 Markdown 写的，没法逐章 import 组件，
 * 所以互动组件统一全局注册，正文里直接写标签即可。
 *
 * 用 async component 注册，保证它们跟着章节按需加载，
 * 不会把高亮器和编译器塞进首屏。
 */
const CodeBlock = defineAsyncComponent(() => import('./CodeBlock.vue'))
const DualCode = defineAsyncComponent(() => import('./DualCode.vue'))
const Playground = defineAsyncComponent(() => import('./Playground.vue'))
const FillBlank = defineAsyncComponent(() => import('./FillBlank.vue'))
const BugHunt = defineAsyncComponent(() => import('./BugHunt.vue'))
const Quiz = defineAsyncComponent(() => import('./Quiz.vue'))
const LayoutLab = defineAsyncComponent(() => import('./LayoutLab.vue'))
const JsLab = defineAsyncComponent(() => import('./JsLab.vue'))

export default {
  install(app) {
    app.component('CodeBlock', CodeBlock)
    app.component('DualCode', DualCode)
    app.component('Playground', Playground)
    app.component('FillBlank', FillBlank)
    app.component('BugHunt', BugHunt)
    app.component('Quiz', Quiz)
    app.component('LayoutLab', LayoutLab)
    app.component('JsLab', JsLab)
  },
}
