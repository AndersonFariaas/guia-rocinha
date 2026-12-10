import { createApp } from 'vue'
import HomeView from './views/HomeView.vue'
import { vReveal } from './directives/reveal'
import { vTilt } from './directives/tilt'
import './style.css'

createApp(HomeView).directive('reveal', vReveal).directive('tilt', vTilt).mount('#app')
