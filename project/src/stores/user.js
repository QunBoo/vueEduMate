import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'

const STORAGE_KEY = 'edumate:admin:user'

// 第 8 章接 mock 接口前，先用本地账号跑通流程
const accounts = [
  { username: 'admin', password: 'admin123', name: '管理员', role: 'admin', email: 'admin@edumate.dev' },
  { username: 'teacher', password: 'teacher123', name: '林岚', role: 'teacher', email: 'teacher@edumate.dev' },
]

function readStoredUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const useUserStore = defineStore('user', () => {
  const user = ref(readStoredUser())

  const isLoggedIn = computed(() => Boolean(user.value))

  watch(
    user,
    (value) => {
      try {
        if (value) localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
        else localStorage.removeItem(STORAGE_KEY)
      } catch {
        /* 隐私模式下写不进去，不影响本次会话 */
      }
    },
    { deep: true },
  )

  function login(username, password) {
    const account = accounts.find(
      (item) => item.username === username && item.password === password,
    )
    if (!account) {
      return { ok: false, message: '账号或密码错误' }
    }
    user.value = {
      username: account.username,
      name: account.name,
      role: account.role,
      email: account.email,
    }
    return { ok: true }
  }

  function logout() {
    user.value = null
  }

  return { user, isLoggedIn, login, logout }
})
