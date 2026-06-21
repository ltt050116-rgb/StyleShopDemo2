<template>
  <div class="app">
    <!-- 全局导航 -->
    <Header />
    <!-- 路由页面渲染 -->
    <router-view />
    <!-- 底部 -->
    <Footer />
  </div>
</template>

<script setup>
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
</script>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>