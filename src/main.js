import { createApp } from 'vue'
import HomeView from './views/HomeView.vue'
import { vReveal } from './directives/reveal'
import './style.css'

createApp(HomeView).directive('reveal', vReveal).mount('#app')
