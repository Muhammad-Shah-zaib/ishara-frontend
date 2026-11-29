import { createPinia } from 'pinia'
import { createApp } from 'vue'
import './assets/main.css'
import App from './App.vue'
import router from './core/router'
import { useSessionStore } from './core/stores/sessionStore'

const app = createApp(App).use(createPinia()).use(router)
// Check the session cookies in the background; the page renders meanwhile.
void useSessionStore().init()
app.mount('#app')
