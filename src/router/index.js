import { createRouter, createWebHistory } from 'vue-router'
import BreedOverview from '../views/BreedOverview.vue'
import BreedDetail from '../views/BreedDetail.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: BreedOverview
    },
    {
      path: '/breed/:breed',
      name: 'breed-detail',
      component: BreedDetail
    }
  ]
})

export default router