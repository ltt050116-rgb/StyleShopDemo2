<template>
  <div class="login-box">
    <div class="form">
      <h2>商城登录</h2>
      <div class="input-item">
        <label>账号</label>
        <input v-model="userInfo.username" placeholder="请输入账号">
      </div>
      <div class="input-item">
        <label>密码</label>
        <input v-model="userInfo.password" type="password" placeholder="请输入密码">
      </div>
      <button class="login-btn" @click="handleLogin">登录</button>
      <RouterLink to="/home" class="back">返回首页</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import { loginApi } from '../api/user'

const router = useRouter()
const userStore = useUserStore()
const userInfo = ref({
  username: '',
  password: ''
})

const handleLogin = async () => {
  try {
    const res = await loginApi(userInfo.value)
    userStore.setUser(res)
    alert('登录成功')
    router.push('/home')
  } catch(err) {
    alert(err)
  }
}
</script>

<style scoped>
.login-box {
  width: 100vw;
  height: calc(100vh - 150px);
  display: flex;
  align-items: center;
  justify-content: center;
}
.form {
  width: 360px;
  padding: 40px;
  border: 1px solid #eee;
  border-radius: 8px;
}
h2 {
  text-align: center;
  margin-bottom: 30px;
  color: var(--main-color);
}
.input-item {
  margin-bottom: 20px;
}
.input-item label {
  display: block;
  margin-bottom: 8px;
}
.input-item input {
  width: 100%;
  height: 40px;
  border: 1px solid #ddd;
  padding: 0 10px;
  border-radius: 4px;
}
.login-btn {
  width: 100%;
  height: 42px;
  background: var(--main-color);
  color: #fff;
  font-size: 16px;
  margin-top: 10px;
}
.back {
  display: block;
  text-align: center;
  margin-top: 15px;
  color: var(--gray);
  font-size: 14px;
}
</style>