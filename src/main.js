import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import InteractiveComponents from './components/interactive'

import './styles/tokens.css'
import './styles/base.css'
import './styles/markdown.css'
import './styles/code.css'
import './styles/exercise.css'

createApp(App)
  .use(createPinia())
  .use(router)
  .use(InteractiveComponents)
  .mount('#app')
