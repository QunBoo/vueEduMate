<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'

import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

const menus = [
  { label: '概览', to: '/dashboard' },
  { label: '课程管理', to: '/courses' },
  { label: '学员管理' },
  { label: '数据分析' },
  { label: '系统设置' },
]

const displayName = computed(() => userStore.user?.name ?? '未登录')
const displayRole = computed(() =>
  userStore.user?.role === 'admin' ? '管理员' : '讲师',
)
const avatarText = computed(() => displayName.value.slice(0, 1))

function logout() {
  userStore.logout()
  router.push('/login')
}
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar__brand">
      <span class="sidebar__logo">E</span>
      <span class="sidebar__name">EduAdmin</span>
    </div>

    <nav class="sidebar__nav">
      <template v-for="item in menus" :key="item.label">
        <RouterLink
          v-if="item.to"
          :to="item.to"
          class="sidebar__link"
          active-class="sidebar__link--active"
        >
          {{ item.label }}
        </RouterLink>
        <span v-else class="sidebar__link sidebar__link--todo">
          {{ item.label }}
          <span class="sidebar__todo">待建设</span>
        </span>
      </template>
    </nav>

    <div class="sidebar__foot">
      <div class="sidebar__user">
        <span class="sidebar__avatar">{{ avatarText }}</span>
        <span class="sidebar__user-info">
          <span class="sidebar__user-name">{{ displayName }}</span>
          <span class="sidebar__user-role">{{ displayRole }}</span>
        </span>
      </div>
      <button type="button" class="sidebar__logout" @click="logout">退出登录</button>
      <p class="sidebar__foot-note">M3：路由由 vue-router 接管，用户与筛选条件存在 Pinia</p>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  display: flex;
  flex: none;
  flex-direction: column;
  width: var(--sidebar-w);
  min-height: 100vh;
  padding: var(--space-5) var(--space-3);
  background: var(--sidebar-bg);
  color: var(--sidebar-ink);
}

.sidebar__brand {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: 0 var(--space-2) var(--space-5);
}

.sidebar__logo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: #42b883;
  color: #14301f;
  font-weight: 700;
}

.sidebar__name {
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.sidebar__link {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding: 9px var(--space-3);
  border-radius: 8px;
  font-size: 14px;
  transition: background 0.15s ease, color 0.15s ease;
}

.sidebar__link:hover {
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
}

.sidebar__link--active {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.sidebar__link--active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 9px;
  bottom: 9px;
  width: 3px;
  border-radius: 0 3px 3px 0;
  background: #42b883;
}

.sidebar__link--todo {
  color: rgba(255, 255, 255, 0.35);
  cursor: default;
}

.sidebar__link--todo:hover {
  background: transparent;
  color: rgba(255, 255, 255, 0.35);
}

.sidebar__todo {
  font-size: 10px;
  letter-spacing: 0.04em;
}

.sidebar__foot {
  margin-top: auto;
  padding: var(--space-3);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
}

.sidebar__user {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.sidebar__avatar {
  display: grid;
  flex: none;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: rgba(66, 184, 131, 0.2);
  color: #8fe0b8;
  font-size: 13px;
  font-weight: 600;
}

.sidebar__user-info {
  display: flex;
  min-width: 0;
  flex-direction: column;
}

.sidebar__user-name {
  overflow: hidden;
  color: #fff;
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sidebar__user-role {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.45);
}

.sidebar__logout {
  width: 100%;
  margin-top: var(--space-3);
  padding: 6px 10px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 6px;
  background: transparent;
  color: rgba(255, 255, 255, 0.72);
  font-size: 12px;
}

.sidebar__logout:hover {
  border-color: rgba(255, 255, 255, 0.32);
  color: #fff;
}

.sidebar__foot-note {
  margin-top: var(--space-3);
  font-size: 11px;
  line-height: 1.6;
}

@media (max-width: 860px) {
  .sidebar {
    display: none;
  }
}
</style>
