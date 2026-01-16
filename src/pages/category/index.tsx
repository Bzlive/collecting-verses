import { useEffect, useState } from 'react'
import { View, Text } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { Poem } from '../../types/poem'
import { fetchPoemsByCategory } from '../../services/poems'
import PoemCard from '../../components/PoemCard'

const Category = () => {
  const { params } = useRouter()
  const categoryId = params?.id ?? ''
  const categoryName = params?.name ?? '分类'
  const [list, setList] = useState<Poem[]>([])

  useEffect(() => {
    if (categoryName) {
      Taro.setNavigationBarTitle({ title: categoryName })
    }
  }, [categoryName])

  useEffect(() => {
    const loadData = async () => {
      if (!categoryId) {
        setList([])
        return
      }
      const data = await fetchPoemsByCategory(categoryId)
      setList(data)
    }
    loadData()
  }, [categoryId])

  return (
    <View className="min-h-screen px-4 pb-6 pt-4">
      <Text className="text-base font-semibold text-slate-900">
        {categoryName} · 共 {list.length} 首
      </Text>
      <View className="mt-4 flex flex-col gap-3">
        {list.map(item => (
          <PoemCard key={item.id} poem={item} />
        ))}
      </View>
    </View>
  )
}

export default Category
