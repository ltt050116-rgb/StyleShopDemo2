import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  // ========== 对应 state 响应式数据 ==========
  const cartList = ref(JSON.parse(localStorage.getItem('cart')) || [])

  // ========== 对应 getters 计算属性 ==========
  // 选中商品列表
  const selectedList = computed(() => cartList.value.filter(v => v.selected))
  // 选中总数量
  const selectedTotal = computed(() => 
    cartList.value.filter(v => v.selected).reduce((sum, item) => sum + item.num, 0)
  )
  // 选中总价
  const selectedPrice = computed(() => 
    cartList.value.filter(v => v.selected).reduce((sum, item) => sum + item.price * item.num, 0).toFixed(2)
  )

  // ========== 对应 actions 方法 ==========
  // 本地持久化（内部工具函数，不对外暴露）
  const saveLocal = () => {
    localStorage.setItem('cart', JSON.stringify(cartList.value))
  }

  // 添加商品到购物车
  const addCart = (good, num = 1) => {
    const item = cartList.value.find(v => v.id === good.id)
    if (item) {
      item.num += num
    } else {
      cartList.value.push({
        ...good,
        num,
        selected: true
      })
    }
    saveLocal()
  }

  // 修改商品数量
  const changeNum = (id, num) => {
    const item = cartList.value.find(v => v.id === id)
    if (item) item.num = num
    saveLocal()
  }

  // 删除商品
  const delGood = (id) => {
    cartList.value = cartList.value.filter(v => v.id !== id)
    saveLocal()
  }

  // 单选切换
  const toggleSelect = (id) => {
    const item = cartList.value.find(v => v.id === id)
    if (item) item.selected = !item.selected
    saveLocal()
  }

  // 全选/取消全选
  const selectAll = (flag) => {
    cartList.value.forEach(v => v.selected = flag)
    saveLocal()
  }

  // ========== 对外暴露（组件可访问的变量/方法） ==========
  return {
    cartList,
    selectedList,
    selectedTotal,
    selectedPrice,
    addCart,
    changeNum,
    delGood,
    toggleSelect,
    selectAll
  }
})