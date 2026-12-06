import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useCourseStore = defineStore('courses', () => {
  const keyword = ref('')
  const status = ref('all')
  const page = ref(1)
  const size = ref(8)

  function resetFilters() {
    keyword.value = ''
    status.value = 'all'
    page.value = 1
  }

  return { keyword, status, page, size, resetFilters }
})
