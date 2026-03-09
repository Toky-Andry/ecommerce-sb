import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router' // Adjust the path if your router file is located elsewhere
import App from './App.vue'
import './style.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')