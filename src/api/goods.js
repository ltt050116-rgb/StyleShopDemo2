import request from '../utils/request'
import { bannerList, categoryList, goodsList } from '../mock/data'

// 获取轮播图
export const getBanner = () => {
  return new Promise(resolve => resolve(bannerList))
}

// 获取分类
export const getCategory = () => {
  return new Promise(resolve => resolve(categoryList))
}

// 获取全部商品
export const getGoods = () => {
  return new Promise(resolve => resolve(goodsList))
}

// 根据id获取单商品详情
export const getGoodsById = (id) => {
  return new Promise(resolve => {
    const good = goodsList.find(item => item.id === id)
    resolve(good)
  })
}