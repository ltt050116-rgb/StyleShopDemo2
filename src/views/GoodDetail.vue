<template>
  <div class="container detail" v-if="good">
    <div class="img-box">
      <img :src="good.img" alt="">
    </div>
    <div class="info">
      <h2>{{ good.name }}</h2>
      <div class="price">
        <span class="now">¥{{ good.price }}</span>
        <span class="old">原价 ¥{{ good.oldPrice }}</span>
      </div>
      <p class="sales">销量：{{ good.sales }}</p>
      <p class="desc">{{ good.desc }}</p>
      <div class="num-box">
        <span>数量：</span>
        <button @click="num--" :disabled="num<=1">-</button>
        <input v-model.number="num" type="number" min="1">
        <button @click="num++">+</button>
      </div>
      <div class="btns">
        <button class="cart-btn" @click="addCart">加入购物车</button>
        <button class="buy-btn" @click="$router.push('/cart')">立即购买</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { getGoodsById } from '../api/goods'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()
const good = ref(null)
const num = ref(1)

// 根据路由id获取商品
const getDetail = async () => {
  const res = await getGoodsById(route.params.id)
  good.value = res
}

const addCart = () => {
  cartStore.addCart(good.value, num.value)
  alert('添加成功，前往购物车查看')
}

onMounted(()=> getDetail())
</script>

<style scoped>
.detail {
  display: flex;
  gap: 50px;
  padding: 40px 0;
}
.img-box {
  width: 400px;
}
.img-box img {
  width: 100%;
}
.info h2 {
  font-size: 24px;
  margin-bottom: 15px;
}
.price .now {
  font-size: 28px;
  color: var(--main-color);
  font-weight: bold;
}
.price .old {
  margin-left: 15px;
  color: var(--gray);
  text-decoration: line-through;
}
.sales,.desc {
  margin: 12px 0;
  color: #666;
}
.num-box {
  margin: 25px 0;
  display: flex;
  align-items: center;
  gap: 10px;
}
.num-box button {
  width: 30px;
  height: 30px;
  border: 1px solid #ddd;
}
.num-box input {
  width: 50px;
  height: 30px;
  text-align: center;
  border: 1px solid #ddd;
}
.btns {
  display: flex;
  gap: 20px;
}
.cart-btn {
  width: 140px;
  height: 42px;
  border: 1px solid var(--main-color);
  color: var(--main-color);
  background: #fff;
}
.buy-btn {
  width: 140px;
  height: 42px;
  background: var(--main-color);
  color: #fff;
}
</style>