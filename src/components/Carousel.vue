<template>
  <div class="carousel">
    <div class="img-box" :style="{transform: `translateX(${ -index * 100 }%)`}">
      <div v-for="item in bannerList" :key="item.id" class="banner-item">
        <img :src="item.img" alt="">
      </div>
    </div>
    <!-- 切换按钮 -->
    <button class="prev" @click="prev">‹</button>
    <button class="next" @click="next">›</button>
    <!-- 小圆点 -->
    <div class="dots">
      <span v-for="(item,i) in bannerList" :key="item.id"
            :class="{active: index === i}" @click="index = i"></span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { getBanner } from '../api/goods'

const bannerList = ref([])
const index = ref(0)
let timer = null

// 获取轮播数据
getBanner().then(res => bannerList.value = res)

// 自动轮播
const autoPlay = () => {
  timer = setInterval(() => {
    index.value = index.value === bannerList.value.length -1 ? 0 : index.value +1
  }, 3000)
}

// 上一张
const prev = () => {
  index.value = index.value === 0 ? bannerList.value.length -1 : index.value -1
}
// 下一张
const next = () => {
  index.value = index.value === bannerList.value.length -1 ? 0 : index.value +1
}

onMounted(()=> autoPlay())
onUnmounted(()=> clearInterval(timer))
</script>

<style scoped>
.carousel {
  width: 100%;
  height: 400px;
  overflow: hidden;
  position: relative;
}
.img-box {
  display: flex;
  height: 100%;
  transition: all 0.5s ease;
}
.banner-item {
  width: 100%;
  flex-shrink: 0;
}
.banner-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.prev,.next {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  background: rgba(0,0,0,0.3);
  color: #fff;
  font-size: 20px;
}
.prev { left: 20px; }
.next { right: 20px; }
.dots {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
}
.dots span {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #fff;
  cursor: pointer;
}
.dots span.active {
  background: var(--main-color);
}
</style>