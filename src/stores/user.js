import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  // 1. 对应原 state 响应式数据
  const token = ref(localStorage.getItem('token') || '')
  const username = ref(localStorage.getItem('username') || '')

  // 2. 对应原 getters 计算属性
  const isLogin = computed(() => !!token.value)

  // 3. 对应原 actions 方法
  // 登录存储信息
  const setUser = (info) => {
    token.value = info.token
    username.value = info.name
    localStorage.setItem('token', info.token)
    localStorage.setItem('username', info.name)
  }

  // 退出登录
  const logout = () => {
    token.value = ''
    username.value = ''
    localStorage.removeItem('token')
    localStorage.removeItem('username')
  }

  // 4. 对外暴露所有需要组件使用的变量/方法
  return {
    token,
    username,
    isLogin,
    setUser,
    logout
  }
})