import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../stores/user'

// 路由懒加载（优化打包体积）
const Home = () => import('../views/Home.vue')
const GoodList = () => import('../views/GoodList.vue')
const GoodDetail = () => import('../views/GoodDetail.vue')
const Cart = () => import('../views/Cart.vue')
const Login = () => import('../views/Login.vue')
const UserCenter = () => import('../views/UserCenter.vue')

const routes = [
  { path: '/', redirect: '/home' },
  { path: '/home', component: Home },
  { path: '/goods', component: GoodList },
  { path: '/detail/:id', component: GoodDetail },
  { path: '/cart', component: Cart, meta: { needLogin: true } }, // 需要登录
  { path: '/login', component: Login },
  { path: '/user', component: UserCenter, meta: { needLogin: true } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫：未登录拦截购物车、个人中心
router.beforeEach((to,from,next) => {
  const userStore = useUserStore()
  if(to.meta.needLogin && !userStore.isLogin) {
    next('/login')
  } else {
    next()
  }
})

export default router
