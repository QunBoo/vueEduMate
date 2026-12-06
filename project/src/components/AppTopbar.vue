<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { useCourseStore } from '@/stores/course'
import { useUserStore } from '@/stores/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const courseStore = useCourseStore()

const title = computed(() => route.meta.title ?? '概览')
const avatarText = computed(() => (userStore.user?.name ?? '?').slice(0, 1))

function search() {
  router.push('/courses')
}
</script>

<template>
  <header class="topbar">
    <p class="topbar__crumb">工作台 <span class="topbar__sep">/</span> {{ title }}</p>

    <div class="topbar__actions">
      <form class="topbar__search-form" @submit.prevent="search">
        <input
          v-model="courseStore.keyword"
          class="topbar__search"
          type="search"
          placeholder="搜索课程、学员"
        />
      </form>
      <span class="topbar__avatar">{{ avatarText }}</span>
    </div>
  </header>
</template>

<style scoped>
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  height: var(--topbar-h);
  padding: 0 var(--space-5);
  border-bottom: 1px solid var(--line);
  background: var(--surface);
}

.topbar__crumb {
  color: var(--ink-muted);
  font-size: 13px;
}

.topbar__sep {
  margin: 0 4px;
  color: var(--line);
}

.topbar__actions {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.topbar__search {
  width: 220px;
  padding: 7px 12px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--bg);
  font-size: 13px;
  outline: none;
}

.topbar__search:focus {
  border-color: var(--primary);
  background: var(--surface);
}

.topbar__avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--primary-soft);
  color: var(--primary-strong);
  font-size: 13px;
  font-weight: 600;
}

@media (max-width: 640px) {
  .topbar {
    padding: 0 var(--space-4);
  }

  .topbar__search {
    width: 140px;
  }
}
</style>
