/**
 * 课程唯一数据源。
 * 侧边栏、路由、进度统计都从这里读，新增章节只需要在这一处登记。
 *
 * status: 'published' 表示讲义已完成（必须有 component），
 *         'planned' 表示只占位、暂不开放点击。
 */
export const chapters = [
  {
    id: 'ch00',
    no: '00',
    title: '心智模型对齐',
    summary: '浏览器到底在做什么，为什么前端要把"操作 DOM"换成"描述状态"。',
    section: '导论',
    status: 'published',
    component: () => import('./ch00.md'),
  },
  {
    id: 'ch01',
    no: '01',
    title: 'CSS 够用就好',
    summary: '盒模型、flex 布局、层叠优先级与 CSS 变量，只讲后台页面真正会用到的部分。',
    section: '基础补完',
    status: 'published',
    // 第 1 章采用「一节一页」：每页先抛问题，再用一个工具解决
    lessons: [
      {
        id: 's1',
        no: '1.1',
        title: '侧边栏骨架',
        question: '一个后台页面，怎么用几行 CSS 描述「侧边栏 + 内容区」？',
        summary: '先不背属性，把页面看成两个块加一个容器。',
        component: () => import('./ch01/s1.md'),
      },
      {
        id: 's2',
        no: '1.2',
        title: '横排还是竖排',
        question: '两块内容怎么横着排、怎么竖着排？',
        summary: 'flex-direction 决定主轴方向，后面的对齐属性都跟着主轴走。',
        component: () => import('./ch01/s2.md'),
      },
      {
        id: 's3',
        no: '1.3',
        title: '固定与吃满',
        question: '侧边栏宽度固定、内容区吃掉剩余空间，怎么写？',
        summary: 'flex: none 与 flex: 1 的分工，以及 min-width: 0 为什么不能忘。',
        component: () => import('./ch01/s3.md'),
      },
      {
        id: 's4',
        no: '1.4',
        title: '间距与对齐',
        question: '元素之间怎么留空隙，又怎么居中、换行？',
        summary: 'justify-content、align-items、gap、flex-wrap 各管一件事。',
        component: () => import('./ch01/s4.md'),
      },
      {
        id: 's5',
        no: '1.5',
        title: 'float 时代',
        question: '在 flex 之前，前端怎么排两栏？为什么要换掉它？',
        summary: 'float + clear 能排，但高度塌陷和清除浮动让它不适合新项目。',
        component: () => import('./ch01/s5.md'),
      },
      {
        id: 's6',
        no: '1.6',
        title: 'grid 上场',
        question: '什么时候该用 grid，而不是 flex？',
        summary: '一维排列用 flex，二维网格用 grid，两者可以嵌套。',
        component: () => import('./ch01/s6.md'),
      },
      {
        id: 's7',
        no: '1.7',
        title: '拼成后台骨架',
        question: '把前面的属性拼起来，能不能写出一个可用的后台骨架？',
        summary: '一次完整实操：容器、两栏、间距、溢出处理，最后自测。',
        component: () => import('./ch01/s7.md'),
      },
    ],
  },
  {
    id: 'ch02',
    no: '02',
    title: 'JS 必要子集',
    summary: '模块、解构、Promise、数组方法，全程对着 Python 和 Java 讲。',
    section: '基础补完',
    status: 'published',
    lessons: [
      {
        id: 's1',
        no: '2.1',
        title: '变量与作用域',
        question: '同一份数据，为什么有时用 const，有时必须用 let？',
        summary: '先解决"值为什么变了"，再区分 null 和 undefined。',
        component: () => import('./ch02/s1.md'),
      },
      {
        id: 's2',
        no: '2.2',
        title: '箭头函数',
        question: '函数为什么默认写成箭头？它和普通函数差在哪？',
        summary: '一句话：箭头更短，也不绑定自己的 this。',
        component: () => import('./ch02/s2.md'),
      },
      {
        id: 's3',
        no: '2.3',
        title: '相等比较',
        question: '0、"0"、null、undefined，怎么比才不出错？',
        summary: '一律用 ===，判空用 == null 一条盖住两种情况。',
        component: () => import('./ch02/s3.md'),
      },
      {
        id: 's4',
        no: '2.4',
        title: '数组方法',
        question: '一个数组，怎么筛出我要的数据并算出总数？',
        summary: 'filter 筛、map 转、reduce 汇总，都不改原数组。',
        component: () => import('./ch02/s4.md'),
      },
      {
        id: 's5',
        no: '2.5',
        title: '异步请求',
        question: '请求还没回来，页面为什么不能卡住？',
        summary: 'Promise 是前端的 Future；fetch 的 HTTP 错误要自己检查。',
        component: () => import('./ch02/s5.md'),
      },
      {
        id: 's6',
        no: '2.6',
        title: '模块与收尾',
        question: '把代码拆成模块，和后端的包有什么不同？',
        summary: 'import / export 是文件级边界；最后用两道练习收束本章。',
        component: () => import('./ch02/s6.md'),
      },
    ],
  },
  {
    id: 'ch03',
    no: '03',
    title: '第一个 Vue 页面',
    summary: '用 Vite 建项目，读懂单文件组件，理解 ref 为什么能取代手动改 DOM。',
    section: 'Vue 核心',
    status: 'published',
    component: () => import('./ch03.md'),
  },
  {
    id: 'ch04',
    no: '04',
    title: '模板与指令',
    summary: 'v-if、v-for、v-model、计算属性：把数据映射成视图的最短路径。',
    section: 'Vue 核心',
    status: 'published',
    component: () => import('./ch04.md'),
  },
  {
    id: 'ch05',
    no: '05',
    title: '组件化',
    summary: 'props、emit、slot，以及"什么时候该拆组件"的判断标准。',
    section: 'Vue 核心',
    status: 'published',
    component: () => import('./ch05.md'),
  },
  {
    id: 'ch06',
    no: '06',
    title: '路由',
    summary: 'SPA 的页面切换、动态路由、导航守卫——它更像是后端的拦截器。',
    section: 'Vue 核心',
    status: 'published',
    component: () => import('./ch06.md'),
  },
  {
    id: 'ch07',
    no: '07',
    title: 'Pinia 状态管理',
    summary: '跨组件共享数据，对比后端的全局单例与会话，说清为什么需要它。',
    section: 'Vue 核心',
    status: 'published',
    component: () => import('./ch07.md'),
  },
  {
    id: 'ch08',
    no: '08',
    title: '与后端对话',
    summary: 'axios 封装、拦截器、loading 与错误态、token 鉴权、跨域到底是谁的问题。',
    section: '工程实战',
    status: 'planned',
  },
  {
    id: 'ch09',
    no: '09',
    title: '样式工程与 Element Plus',
    summary: 'scoped、CSS 变量、响应式栅格，然后决定什么时候该把手写样式交给组件库。',
    section: '工程实战',
    status: 'planned',
  },
  {
    id: 'ch10',
    no: '10',
    title: '实战合体：EduAdmin',
    summary: '列表、表单、详情、权限、图表，把前面所有章节拼成一个能交付的后台。',
    section: '工程实战',
    status: 'planned',
  },
  {
    id: 'ch11',
    no: '11',
    title: 'TypeScript 与 Vue',
    summary: '只讲够用的类型：给 props、接口响应、事件补上类型，不碰类型体操。',
    section: '工程实战',
    status: 'planned',
  },
  {
    id: 'ch12',
    no: '12',
    title: '构建与部署',
    summary: '打包产物长什么样、环境变量怎么分、静态托管上线要做哪些事。',
    section: '工程实战',
    status: 'planned',
  },
]

/** 按章节首次出现的顺序归组，供侧边栏使用 */
export const sections = chapters.reduce((groups, chapter) => {
  const group = groups.find((item) => item.title === chapter.section)
  if (group) {
    group.chapters.push(chapter)
  } else {
    groups.push({ title: chapter.section, chapters: [chapter] })
  }
  return groups
}, [])

export const publishedChapters = chapters.filter(
  (chapter) =>
    chapter.status === 'published' && (chapter.component || chapter.lessons?.length),
)

export function isPagedChapter(chapter) {
  return Boolean(chapter?.lessons?.length)
}

/** 一个章节包含多少个学习单元：分页章节按小节算，整章阅读的章节算 1 页 */
export function unitCount(chapter) {
  return isPagedChapter(chapter) ? chapter.lessons.length : 1
}

export const totalUnits = publishedChapters.reduce(
  (sum, chapter) => sum + unitCount(chapter),
  0,
)

export function getChapter(id) {
  return chapters.find((chapter) => chapter.id === id) ?? null
}

export function chapterPath(chapter) {
  return `/learn/${chapter.id}`
}

export function sectionPath(chapter, lesson) {
  return `/learn/${chapter.id}/${lesson.id}`
}

export function getLesson(chapter, lessonId) {
  return chapter?.lessons?.find((lesson) => lesson.id === lessonId) ?? null
}

/** 小节在章内的位置，用于上一页 / 下一页 */
export function getLessonIndex(chapter, lessonId) {
  return chapter?.lessons?.findIndex((lesson) => lesson.id === lessonId) ?? -1
}

/** 上一章 / 下一章：只在已发布章节之间跳转 */
export function getNeighbors(id) {
  const index = publishedChapters.findIndex((chapter) => chapter.id === id)
  if (index === -1) return { prev: null, next: null }
  return {
    prev: publishedChapters[index - 1] ?? null,
    next: publishedChapters[index + 1] ?? null,
  }
}
