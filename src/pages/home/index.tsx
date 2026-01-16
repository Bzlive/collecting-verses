import { useEffect, useState } from 'react'
import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import Banner from '../../components/Banner'
import QuickEntry from '../../components/QuickEntry'
import PoemCard from '../../components/PoemCard'
import { Poem, PoemCategory } from '../../types/poem'
import { fetchCategories, fetchRecommendPoems } from '../../services/poems'

const Home = () => {
  const [categories, setCategories] = useState<PoemCategory[]>([])
  const [recommend, setRecommend] = useState<Poem[]>([])

  useEffect(() => {
    const loadData = async () => {
      const [categoryData, recommendData] = await Promise.all([
        fetchCategories(),
        fetchRecommendPoems()
      ])
      setCategories(categoryData)
      setRecommend(recommendData)
    }
    loadData()
  }, [])

  return (
    <View className="min-h-screen px-4 pb-6 pt-4 text-text-color">
      <View
        className="flex items-center gap-2 rounded-full border border-light-gary bg-white px-4 py-3 text-sm text-secondary-gary"
        onClick={() => Taro.navigateTo({ url: '/pages/search/index' })}
      >
        <Text className="text-base text-gray-99">🔍</Text>
        <Text className="text-gray-99">搜索诗词、名句</Text>
      </View>

      <View className="mt-4">
        <Banner />
      </View>

      <View className="mt-4">
        <QuickEntry
          categories={categories}
          onSelect={item =>
            Taro.navigateTo({
              url: `/pages/category/index?id=${item.id}&name=${item.name}`
            })
          }
        />
      </View>

      <View className="mt-6">
        <Text className="text-base font-semibold text-text-color">推荐列表</Text>
        <View className="mt-3 flex flex-col gap-3">
          {recommend.map(item => (
            <PoemCard key={item.id} poem={item} />
          ))}
        </View>
      </View>
    </View>
  )
}

export default Home
