import { createRouter, createWebHistory } from 'vue-router'

import { getChapter, getLesson, isPagedChapter } from '@/content/registry'
import ChapterPage from '@/pages/ChapterPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: () => import('@/pages/HomePage.vue') },
    { path: '/learn/:chapterId', name: 'chapter', component: ChapterPage },
    {
      path: '/learn/:chapterId/:lessonId',
      name: 'lesson',
      component: () => import('@/pages/LessonPage.vue'),
    },
    { path: '/lab', name: 'lab', component: () => import('@/pages/LabPage.vue') },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
})

// 未发布、拼错或不存在的小节，一律给一个可继续的落点，避免空白页
router.beforeEach((to) => {
  const chapter = getChapter(to.params.chapterId)

  if (to.name === 'chapter') {
    if (!chapter || chapter.status !== 'published') return { name: 'home' }
    return true
  }

  if (to.name === 'lesson') {
    if (!chapter || chapter.status !== 'published') return { name: 'home' }
    if (!isPagedChapter(chapter) || !getLesson(chapter, to.params.lessonId)) {
      return { name: 'chapter', params: { chapterId: chapter.id } }
    }
  }

  return true
})

export default router
