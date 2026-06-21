<template>
  <div class="container user">
    <h2>个人中心</h2>
    <div class="info-card">
      <p>欢迎你，{{ userStore.username }}</p>
      <div class="menu">
        <div class="menu-item">我的订单</div>
        <div class="menu-item">我的收藏</div>
        <div class="menu-item">收货地址</div>
        <div class="menu-item">账户安全</div>
      </div>
      <button class="logout" @click="userStore.logout;$router.push('/login')">退出登录</button>
    </div>
  </div>
</template>

<script setup>
import { useUserStore } from '../stores/user'
const userStore = useUserStore()
</script>

<style scoped>
.user {
  padding: 40px 0;
}
.info-card {
  margin-top: 30px;
  padding: 30px;
  border: 1px solid #eee;
  border-radius: 8px;
}
.info-card p {
  font-size: 18px;
  margin-bottom: 25px;
}
.menu {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
}
.menu-item {
  width: 160px;
  height: 80px;
  line-height: 80px;
  text-align: center;
  background: var(--light-gray);
  border-radius: 6px;
  cursor: pointer;
}
.logout {
  width: 120px;
  height: 38px;
  background: #333;
  color: #fff;
}
</style>