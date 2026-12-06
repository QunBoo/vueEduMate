import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'

import { isPagedChapter, publishedChapters, totalUnits } from '@/content/registry'

const STORAGE_KEY = 'edumate:progress:v1'

function readStorage() {
  const empty = { completed: [], completedLessons: [], lastVisited: null, lastLesson: null }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return empty
    const data = JSON.parse(raw)
    return {
      completed: Array.isArray(data.completed)
        ? data.completed.filter((id) => typeof id === 'string')
        : [],
      completedLessons: Array.isArray(data.completedLessons)
        ? data.completedLessons.filter((id) => typeof id === 'string')
        : [],
      lastVisited: typeof data.lastVisited === 'string' ? data.lastVisited : null,
      lastLesson:
        data.lastLesson && typeof data.lastLesson === 'object'
          ? {
              chapterId: String(data.lastLesson.chapterId ?? ''),
              lessonId: String(data.lastLesson.lessonId ?? ''),
            }
          : null,
    }
  } catch {
    return empty
  }
}

function lessonKey(chapterId, lessonId) {
  return `${chapterId}/${lessonId}`
}

export const useProgressStore = defineStore('progress', () => {
  const initial = readStorage()
  const completed = ref(initial.completed)
  const completedLessons = ref(initial.completedLessons)
  const lastVisited = ref(initial.lastVisited)
  const lastLesson = ref(initial.lastLesson)

  const total = totalUnits

  const doneCount = computed(() =>
    publishedChapters.reduce((sum, chapter) => {
      if (isPagedChapter(chapter)) {
        const done = chapter.lessons.filter((lesson) =>
          completedLessons.value.includes(lessonKey(chapter.id, lesson.id)),
        ).length
        return sum + done
      }
      return sum + (completed.value.includes(chapter.id) ? 1 : 0)
    }, 0),
  )

  const percent = computed(() =>
    total === 0 ? 0 : Math.round((doneCount.value / total) * 100),
  )

  watch(
    [completed, completedLessons, lastVisited, lastLesson],
    () => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            completed: completed.value,
            completedLessons: completedLessons.value,
            lastVisited: lastVisited.value,
            lastLesson: lastLesson.value,
          }),
        )
      } catch {
        /* 隐私模式下写不进去也不影响阅读 */
      }
    },
    { deep: true },
  )

  // 整章阅读的章节
  function isDone(id) {
    return completed.value.includes(id)
  }

  function toggleDone(id) {
    completed.value = isDone(id)
      ? completed.value.filter((item) => item !== id)
      : [...completed.value, id]
  }

  // 一节一页的章节
  function isLessonDone(chapterId, lessonId) {
    return completedLessons.value.includes(lessonKey(chapterId, lessonId))
  }

  function toggleLessonDone(chapterId, lessonId) {
    const key = lessonKey(chapterId, lessonId)
    completedLessons.value = isLessonDone(chapterId, lessonId)
      ? completedLessons.value.filter((item) => item !== key)
      : [...completedLessons.value, key]
  }

  function isChapterDone(chapter) {
    if (!chapter) return false
    if (!isPagedChapter(chapter)) return isDone(chapter.id)
    return chapter.lessons.every((lesson) => isLessonDone(chapter.id, lesson.id))
  }

  function chapterDoneCount(chapter) {
    if (!chapter) return 0
    if (!isPagedChapter(chapter)) return isDone(chapter.id) ? 1 : 0
    return chapter.lessons.filter((lesson) => isLessonDone(chapter.id, lesson.id)).length
  }

  function visit(chapterId, lessonId = null) {
    lastVisited.value = chapterId
    lastLesson.value = lessonId ? { chapterId, lessonId } : null
  }

  return {
    completed,
    completedLessons,
    lastVisited,
    lastLesson,
    total,
    doneCount,
    percent,
    isDone,
    toggleDone,
    isLessonDone,
    toggleLessonDone,
    isChapterDone,
    chapterDoneCount,
    visit,
  }
})
