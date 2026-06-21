<template>
  <header class="header">
    <div class="container nav-wrap">
      <div class="logo">
        <RouterLink to="/">FASHION时尚商城</RouterLink>
      </div>
      <nav class="nav">
        <RouterLink to="/home">首页</RouterLink>
        <RouterLink to="/goods">全部商品</RouterLink>
      </nav>
      <div class="user-info">
        <template v-if="!userStore.isLogin">
          <RouterLink to="/login">登录</RouterLink>
        </template>
        <template v-else>
          <span>{{ userStore.username }}</span>
          <RouterLink to="/user">个人中心</RouterLink>
          <RouterLink to="/cart">购物车({{ cartStore.selectedTotal }})</RouterLink>
          <button @click="userStore.logout">退出</button>
        </template>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useUserStore } from '../stores/user'
import { useCartStore } from '../stores/cart'
import { RouterLink } from 'vue-router'

const userStore = useUserStore()
const cartStore = useCartStore()
</script>

<style scoped>
.header {
  background: #fff;
  box-shadow: 0 2px 6px #eee;
}
.nav-wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
}
.logo a {
  font-size: 24px;
  font-weight: bold;
  color: var(--main-color);
}
.nav {
  display: flex;
  gap: 30px;
}
.nav a {
  font-size: 16px;
}
.user-info {
  display: flex;
  gap: 20px;
  align-items: center;
}
.user-info button {
  background: var(--main-color);
  color: #fff;
  padding: 4px 12px;
  border-radius: 4px;
}
</style>