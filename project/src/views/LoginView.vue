<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { useUserStore } from '@/stores/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const form = reactive({ username: 'admin', password: 'admin123' })
const error = ref('')
const submitting = ref(false)

function submit() {
  error.value = ''
  if (!form.username.trim() || !form.password) {
    error.value = '用户名和密码都不能为空'
    return
  }

  submitting.value = true
  const result = userStore.login(form.username.trim(), form.password)
  submitting.value = false

  if (!result.ok) {
    error.value = result.message
    return
  }

  router.push(route.query.redirect || '/dashboard')
}
</script>

<template>
  <div class="login">
    <aside class="login__brand">
      <div class="login__logo">E</div>
      <h1 class="login__slogan">EduAdmin<br />课程管理后台</h1>
      <p class="login__desc">
        这是讲义里那个从头写到尾的后台项目。登录后可以看到概览和课程列表，
        数据在第 8 章接上 mock 接口。
      </p>
      <p class="login__foot">第 2–7 章：布局骨架 → 路由 → 状态</p>
    </aside>

    <main class="login__panel">
      <form class="login__form" @submit.prevent="submit">
        <p class="login__kicker">账号登录</p>
        <h2 class="login__title">欢迎回来</h2>

        <label class="field">
          <span class="field__label">用户名</span>
          <input v-model="form.username" class="field__input" autocomplete="username" />
        </label>

        <label class="field">
          <span class="field__label">密码</span>
          <input
            v-model="form.password"
            class="field__input"
            type="password"
            autocomplete="current-password"
          />
        </label>

        <p v-if="error" class="login__error">{{ error }}</p>

        <button type="submit" class="login__submit" :disabled="submitting">
          {{ submitting ? '登录中…' : '登录' }}
        </button>

        <p class="login__hint">
          演示账号：admin / admin123（管理员）、teacher / teacher123（讲师）
        </p>
      </form>
    </main>
  </div>
</template>

<style scoped>
.login {
  display: grid;
  min-height: 100vh;
  grid-template-columns: 1.05fr 1fr;
  background: var(--bg);
}

.login__brand {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: clamp(32px, 6vw, 72px);
  background: var(--sidebar-bg);
  color: rgba(255, 255, 255, 0.72);
}

.login__logo {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: #42b883;
  color: #14301f;
  font-size: 22px;
  font-weight: 700;
}

.login__slogan {
  margin-top: 24px;
  color: #fff;
  font-size: clamp(24px, 3vw, 34px);
  line-height: 1.3;
  letter-spacing: -0.02em;
}

.login__desc {
  max-width: 420px;
  margin-top: 16px;
  font-size: 14px;
  line-height: 1.8;
}

.login__foot {
  margin-top: 40px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.45);
}

.login__panel {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.login__form {
  width: 100%;
  max-width: 360px;
  padding: 32px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
}

.login__kicker {
  color: var(--primary);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.login__title {
  margin-top: 8px;
  font-size: 22px;
  color: var(--ink);
}

.field {
  display: block;
  margin-top: 18px;
}

.field__label {
  display: block;
  margin-bottom: 6px;
  color: var(--ink-soft);
  font-size: 12px;
}

.field__input {
  width: 100%;
  padding: 9px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--bg);
  font-size: 13px;
  outline: none;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.field__input:focus {
  border-color: var(--primary);
  background: var(--surface);
}

.login__error {
  margin-top: 14px;
  padding: 8px 10px;
  border-radius: 6px;
  background: #fdeceb;
  color: #a83226;
  font-size: 12px;
  line-height: 1.6;
}

.login__submit {
  width: 100%;
  margin-top: 22px;
  padding: 10px 16px;
  border: 1px solid var(--primary);
  border-radius: 8px;
  background: var(--primary);
  color: #fff;
  font-size: 14px;
  transition: background 0.15s ease;
}

.login__submit:hover {
  background: var(--primary-strong);
}

.login__submit:disabled {
  opacity: 0.6;
  cursor: default;
}

.login__hint {
  margin-top: 16px;
  color: var(--ink-muted);
  font-size: 12px;
  line-height: 1.7;
}

@media (max-width: 860px) {
  .login {
    grid-template-columns: 1fr;
  }

  .login__brand {
    display: none;
  }
}
</style>
