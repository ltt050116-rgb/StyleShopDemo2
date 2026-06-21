<template>
  <div class="container cart">
    <h2>我的购物车</h2>
    <div v-if="cartStore.cartList.length === 0" class="empty">
      购物车暂无商品，<RouterLink to="/goods">去选购</RouterLink>
    </div>
    <div v-else>
      <div class="cart-header">
        <label>
          <input type="checkbox" v-model="allFlag" @change="cartStore.selectAll(allFlag)">
          全选
        </label>
        <span>商品</span>
        <span>单价</span>
        <span>数量</span>
        <span>小计</span>
        <span>操作</span>
      </div>
      <div class="cart-item" v-for="item in cartStore.cartList" :key="item.id">
        <input type="checkbox" v-model="item.selected" @change="cartStore.toggleSelect(item.id)">
        <div class="item-img">
          <img :src="item.img" alt="">
        </div>
        <div class="item-name">{{ item.name }}</div>
        <div class="price">¥{{ item.price }}</div>
        <div class="num">
          <button @click="cartStore.changeNum(item.id, item.num-1)" :disabled="item.num<=1">-</button>
          <span>{{ item.num }}</span>
          <button @click="cartStore.changeNum(item.id, item.num+1)">+</button>
        </div>
        <div class="sub">¥{{ (item.price * item.num).toFixed(2) }}</div>
        <button class="del" @click="cartStore.delGood(item.id)">删除</button>
      </div>
      <div class="total-bar">
        <p>已选商品 <span>{{ cartStore.selectedTotal }}</span> 件，合计：
          <span class="total-price">¥{{ cartStore.selectedPrice }}</span>
        </p>
        <button class="settle">去结算</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
// 全选框绑定
const allFlag = computed({
  get() {
    return cartStore.cartList.length && cartStore.cartList.every(v=>v.selected)
  },
  set(val) {}
})
</script>

<style scoped>
.cart {
  padding: 40px 0;
}
.empty {
  text-align: center;
  padding: 100px 0;
  font-size: 16px;
  color: var(--gray);
}
.empty a {
  color: var(--main-color);
}
.cart-header {
  display: grid;
  grid-template-columns: 80px 380px 120px 160px 120px 80px;
  padding: 15px 10px;
  background: var(--light-gray);
  margin-top: 20px;
}
.cart-item {
  display: grid;
  grid-template-columns: 80px 380px 120px 160px 120px 80px;
  align-items: center;
  padding: 15px 10px;
  border-bottom: 1px solid #eee;
}
.item-img img {
  width: 80px;
  height: 80px;
}
.num {
  display: flex;
  align-items: center;
  gap: 8px;
}
.num button {
  width: 26px;
  height: 26px;
  border: 1px solid #ddd;
}
.del {
  color: var(--gray);
  background: transparent;
}
.total-bar {
  margin-top: 30px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 40px;
  padding: 20px;
  background: var(--light-gray);
}
.total-price {
  color: var(--main-color);
  font-size: 20px;
  font-weight: bold;
  margin-left: 10px;
}
.settle {
  width: 120px;
  height: 40px;
  background: var(--main-color);
  color: #fff;
}
</style>