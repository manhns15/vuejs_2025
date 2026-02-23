import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
    // {
    //   path: '/products',
    //   name: 'products',
    //   component: () => import('../components/theories/lifecycle-hooks/index.vue'),
    // },
    {
      path: '/product/:id',
      name: 'product-detail',
      component: () => import('../components/theories/lifecycle-hooks/ProductDetail.vue'),
      props: true, // Truyền :id thẳng vào component dưới dạng props
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/sc',
      name: 'sc',
      redirect: { name: 'tasks' },
      component: () => import('../todos/Todo.vue'),
      children: [
        {
          path: 'tasks',
          name: 'tasks',
          component: () => import('../todos/tasks/TaskList.vue'),
        },
        {
          path: 'new-task',
          name: 'new-task',
          component: () => import('../todos/tasks/TaskForm.vue'),
        },
        {
          path: 'edit-task/:id',
          name: 'edit-task',
          component: () => import('../todos/tasks/TaskForm.vue'),
          props: true,
        },
      ],
    },
  ],
})
router.beforeEach((to, from, next) => {
  const isLogin = !!localStorage.getItem('isLogin')
  if (to.meta.requiresAuth && !isLogin) {
    alert('Bạn cần đăng nhập để truy cập trang này')
    next({ name: 'home' })
    return
  } else {
    console.log('to', to)
    console.log('from', from)
    next()
  }
})

export default router
