import { createRouter, createWebHashHistory } from 'vue-router'
import Users from './components/Users.vue'
import UserDetail from './components/UserDetail.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/users',
      component: Users
    },
    {
      path: '/users/:id',
      component: UserDetail
    }
  ]
})

export default router

