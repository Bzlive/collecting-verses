import { useState } from 'react'
import { View, Text } from '@tarojs/components'
import Taro, { useDidShow } from '@tarojs/taro'
import { Poem } from '../../../types/poem'
import { fetchPoemsByIds } from '../../../services/poems'
import { getActionIds, getActionMetaMap } from '../../../services/actions'
import { formatTime } from '../../../utils/time'

type Item = Poem & { time?: number }

const Favorites = () => {
  const [list, setList] = useState<Item[]>([])

  useDidShow(() => {
    const loadData = async () => {
      const ids = getActionIds('favorites')
      const meta = getActionMetaMap('favorites')
      const poems = await fetchPoemsByIds(ids)
      const map = new Map(poems.map(item => [item.id, item]))
      const ordered = ids
        .map(id => {
          const poem = map.get(id)
          if (!poem) {
            return null
          }
          return { ...poem, time: meta[id] }
        })
        .filter(Boolean) as Item[]
      setList(ordered)
    }
    loadData()
  })

  return (
    <View className="min-h-screen px-4 pb-8 pt-4 text-text-color">
      <Text className="text-base font-semibold text-text-color">我的收藏</Text>
      <View className="mt-3 overflow-hidden rounded-2xl bg-white shadow-sm">
        {list.length === 0 ? (
          <View className="p-4 text-sm text-secondary-gary">暂无收藏</View>
        ) : (
          list.map((item, index) => (
            <View
              key={item.id}
              className="px-4 py-3"
              onClick={() =>
                Taro.navigateTo({ url: `/pages/detail/index?id=${item.id}` })
              }
            >
              <View className="flex items-center justify-between">
                <View>
                  <Text className="text-sm font-semibold text-text-color">
                    {item.title}
                  </Text>
                  <View className="mt-1 text-xs text-secondary-gary">
                    {item.dynasty} · {item.author}
                  </View>
                </View>
                <Text className="iconfont icon-arrow text-gray-bd" />
              </View>
              <View className="mt-2 flex items-center gap-1 text-xs text-gray-99">
                <Text className="iconfont icon-shoucang text-gray-99" />
                <Text>收藏时间：{formatTime(item.time)}</Text>
              </View>
              {index !== list.length - 1 ? (
                <View className="mt-3 h-px bg-light-gary" />
              ) : null}
            </View>
          ))
        )}
      </View>
    </View>
  )
}

export default Favorites
