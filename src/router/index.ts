import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import QuizPage from '../pages/QuizPage.vue'

const router = createRouter ({
  history: createWebHistory(),
  routes:[
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/quiz',
      name: 'quiz',
      component: QuizPage,
    },
  ],
})

export default router