import { useState } from 'react'
import { View, Text } from '@tarojs/components'
import Taro, { useDidShow } from '@tarojs/taro'
import { getActionIds } from '../../services/actions'

const Mine = () => {
  const [favoriteCount, setFavoriteCount] = useState(0)
  const [footprintCount, setFootprintCount] = useState(0)

  useDidShow(() => {
    const favoriteIds = getActionIds('favorites')
    const footprintIds = getActionIds('footprints')
    setFavoriteCount(favoriteIds.length)
    setFootprintCount(footprintIds.length)
  })

  return (
    <View className="min-h-screen px-4 pb-8 pt-4 text-text-color">
      <View className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <View
          className="flex items-center justify-between px-4 py-4"
          onClick={() => Taro.navigateTo({ url: '/pages/my/footprints/index' })}
        >
          <View>
            <Text className="text-base font-semibold text-text-color">浏览足迹</Text>
            <View className="mt-1 text-xs text-secondary-gary">
              共 {footprintCount} 条记录
            </View>
          </View>
          <Text className="iconfont icon-arrow text-gray-bd" />
        </View>
        <View className="h-px bg-light-gary" />
        <View
          className="flex items-center justify-between px-4 py-4"
          onClick={() => Taro.navigateTo({ url: '/pages/my/favorites/index' })}
        >
          <View>
            <Text className="text-base font-semibold text-text-color">我的收藏</Text>
            <View className="mt-1 text-xs text-secondary-gary">
              共 {favoriteCount} 条记录
            </View>
          </View>
          <Text className="iconfont icon-arrow text-gray-bd" />
        </View>
      </View>
    </View>
  )
}

export default Mine
