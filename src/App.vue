<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

import AppSidebar from '@/components/AppSidebar.vue'

const route = useRoute()
const navOpen = ref(false)

// 手机上点完目录项就收起抽屉
watch(
  () => route.fullPath,
  () => {
    navOpen.value = false
  },
)
</script>

<template>
  <button
    class="nav-toggle"
    :aria-expanded="navOpen"
    aria-controls="app-sidebar"
    @click="navOpen = !navOpen"
  >
    <span class="nav-toggle__icon" aria-hidden="true">☰</span>
    目录
  </button>

  <AppSidebar id="app-sidebar" :class="{ 'is-open': navOpen }" />

  <div v-if="navOpen" class="scrim" @click="navOpen = false" />

  <main class="main">
    <RouterView />
  </main>
</template>

<style scoped>
.main {
  margin-left: var(--sidebar-w);
  min-height: 100vh;
}

.nav-toggle {
  display: none;
  position: fixed;
  top: var(--space-4);
  left: var(--space-4);
  z-index: 60;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  font-size: var(--text-sm);
}

.nav-toggle__icon {
  font-size: 14px;
  line-height: 1;
}

.scrim {
  display: none;
}

@media (max-width: 960px) {
  .main {
    margin-left: 0;
    padding-top: 56px;
  }

  .nav-toggle {
    display: inline-flex;
  }

  .scrim {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 40;
    background: rgba(27, 26, 24, 0.32);
  }
}
</style>
