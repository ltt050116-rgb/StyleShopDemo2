<template>
  <div class="good-card" @click="$router.push(`/detail/${good.id}`)">
    <img :src="good.img" alt="">
    <h4>{{ good.name }}</h4>
    <div class="price">
      <span class="now">¥{{ good.price }}</span>
      <span class="old">¥{{ good.oldPrice }}</span>
    </div>
    <p class="sales">销量 {{ good.sales }}</p>
    <button class="add-cart" @click.stop="handleAdd">加入购物车</button>
  </div>
</template>

<script setup>
import { useCartStore } from '../stores/cart'
const props = defineProps(['good'])
const cartStore = useCartStore()

const handleAdd = () => {
  cartStore.addCart(props.good)
  alert('已加入购物车')
}
</script>

<style scoped>
.good-card {
  width: 230px;
  border: 1px solid #eee;
  padding: 10px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.3s;
}
.good-card:hover {
  box-shadow: 0 3px 12px #eee;
}
.good-card img {
  width: 100%;
  height: 260px;
  object-fit: cover;
}
h4 {
  margin: 10px 0;
  font-size: 14px;
  font-weight: normal;
}
.price .now {
  color: var(--main-color);
  font-size: 18px;
  font-weight: bold;
  margin-right: 8px;
}
.price .old {
  color: var(--gray);
  text-decoration: line-through;
  font-size: 12px;
}
.sales {
  font-size: 12px;
  color: var(--gray);
  margin: 6px 0;
}
.add-cart {
  width: 100%;
  height: 34px;
  background: var(--main-color);
  color: #fff;
  border-radius: 4px;
}
</style>