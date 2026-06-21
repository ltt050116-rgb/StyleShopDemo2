<template>
  <div class="container good-list">
    <div class="left">
      <h4>全部分类</h4>
      <div v-for="item in categoryList" :key="item.id" class="cate"
           :class="{active: cateId === item.id}" @click="cateId = item.id">
        {{ item.name }}
      </div>
    </div>
    <div class="right">
      <div class="sort-bar">
        <span @click="sortType = 'all'" :class="{active: sortType==='all'}">综合</span>
        <span @click="sortType = 'sales'" :class="{active: sortType==='sales'}">销量</span>
        <span @click="sortType = 'price'" :class="{active: sortType==='price'}">价格升序</span>
      </div>
      <div class="goods-wrap">
        <GoodCard v-for="item in filterGoods" :key="item.id" :good="item"/>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import GoodCard from '../components/GoodCard.vue'
import { getCategory, getGoods } from '../api/goods.js'

const categoryList = ref([])
const allGoods = ref([])
const cateId = ref(0)
const sortType = ref('all')

getCategory().then(res => categoryList.value = res)
getGoods().then(res => allGoods.value = res)

// 筛选+排序商品
const filterGoods = computed(()=>{
  let arr = [...allGoods.value]
  // 分类筛选
  if(cateId.value) arr = arr.filter(v=>v.categoryId === cateId.value)
  // 排序
  if(sortType.value === 'sales') arr.sort((a,b)=>b.sales - a.sales)
  if(sortType.value === 'price') arr.sort((a,b)=>a.price - b.price)
  return arr
})
</script>

<style scoped>
.good-list {
  display: flex;
  gap: 30px;
  padding: 30px 0;
}
.left {
  width: 200px;
}
.left h4 {
  margin-bottom: 15px;
}
.cate {
  height: 40px;
  line-height: 40px;
  padding-left: 10px;
  margin-bottom: 6px;
  cursor: pointer;
}
.cate.active {
  background: var(--main-color);
  color: #fff;
  border-radius: 4px;
}
.right {
  flex: 1;
}
.sort-bar {
  display: flex;
  gap: 20px;
  padding: 10px;
  background: var(--light-gray);
  margin-bottom: 20px;
}
.sort-bar span {
  cursor: pointer;
}
.sort-bar span.active {
  color: var(--main-color);
}
.goods-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
</style>