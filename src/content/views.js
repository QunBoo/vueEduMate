import { defineAsyncComponent } from 'vue'

import { publishedChapters } from './registry'

/** 整章阅读的章节：懒加载，切章时才下载对应讲义 */
export const chapterViews = new Map(
  publishedChapters
    .filter((chapter) => chapter.component)
    .map((chapter) => [chapter.id, defineAsyncComponent(chapter.component)]),
)

/** 一节一页的章节：按章 / 小节组合懒加载 */
export const lessonViews = new Map(
  publishedChapters.flatMap((chapter) =>
    (chapter.lessons ?? [])
      .filter((lesson) => lesson.component)
      .map((lesson) => [
        `${chapter.id}/${lesson.id}`,
        defineAsyncComponent(lesson.component),
      ]),
  ),
)

export function getLessonView(chapterId, lessonId) {
  return lessonViews.get(`${chapterId}/${lessonId}`) ?? null
}
