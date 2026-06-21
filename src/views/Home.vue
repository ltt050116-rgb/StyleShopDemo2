<template>
  <div class="container home">
    <!-- 轮播 -->
    <Carousel />
    <!-- 分类导航 -->
    <div class="category">
      <h3>商品分类</h3>
      <div class="cate-list">
        <div v-for="item in categoryList" :key="item.id" class="cate-item">
          {{ item.name }}
        </div>
      </div>
    </div>
    <!-- 热销商品 -->
    <div class="hot-goods">
      <h3>热销推荐</h3>
      <div class="goods-wrap">
        <GoodCard v-for="item in hotList" :key="item.id" :good="item"/>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Carousel from '../components/Carousel.vue'
import GoodCard from '../components/GoodCard.vue'
import { getCategory, getGoods } from '../api/goods'

const categoryList = ref([])
const hotList = ref([])

// 获取分类
getCategory().then(res => categoryList.value = res)
// 获取商品，按销量降序排序
getGoods().then(res => {
  hotList.value = res.sort((a,b)=>b.sales - a.sales)
})
</script>

<style scoped>
.home {
  padding: 20px 0;
}
.category h3,.hot-goods h3 {
  margin: 30px 0 15px;
  font-size: 20px;
}
.cate-list {
  display: flex;
  gap: 20px;
}
.cate-item {
  width: 160px;
  height: 80px;
  line-height: 80px;
  text-align: center;
  background: var(--light-gray);
  border-radius: 6px;
}
.goods-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
</style>