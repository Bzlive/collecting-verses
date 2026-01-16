import { useEffect, useState } from 'react'
import { View, Text, Button, Image } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { Poem } from '../../types/poem'
import { fetchPoemDetail } from '../../services/poems'
import { addFootprint, hasAction, toggleAction } from '../../services/actions'

const Detail = () => {
  const { params } = useRouter()
  const poemId = params?.id ?? ''
  const [poem, setPoem] = useState<Poem | null>(null)
  const [liked, setLiked] = useState(false)
  const [favorited, setFavorited] = useState(false)
  const [learning, setLearning] = useState(false)

  useEffect(() => {
    const loadData = async () => {
      if (!poemId) {
        setPoem(null)
        return
      }
      const data = await fetchPoemDetail(poemId)
      setPoem(data)
      if (data) {
        setLiked(hasAction('likes', data.id))
        setFavorited(hasAction('favorites', data.id))
        setLearning(hasAction('learning', data.id))
        addFootprint(data.id)
      }
    }
    loadData()
  }, [poemId])

  if (!poem) {
    return (
      <View className="min-h-screen px-4 pt-6 text-slate-500">
        暂无详情
      </View>
    )
  }

  return (
    <View className="min-h-screen px-4 pb-8 pt-6">
      <View className="relative overflow-hidden rounded-2xl bg-white p-4">
        <Image
          className="pointer-events-none absolute right-0 top-0 h-40 w-40 opacity-20"
          mode="aspectFill"
          src={require('../../assets/effects/ink.png')}
        />
        <View className="flex items-baseline justify-between">
          <Text className="text-lg font-semibold text-text-color">
            {poem.title}
          </Text>
          <Text className="text-xs text-secondary-gary">
            {poem.dynasty} · {poem.author}
          </Text>
        </View>
        <View className="mt-2 flex items-center gap-4 text-xs text-secondary-gary">
          <View className="flex items-center gap-1">
            <Text className="iconfont icon-liulan text-gray-99" />
            <Text>{poem.viewCount}</Text>
          </View>
          <View className="flex items-center gap-1">
            <Text className="iconfont icon-shoucang text-gray-99" />
            <Text>{poem.favoriteCount}</Text>
          </View>
        </View>
        <View className="mt-4 space-y-2 text-base text-text-color">
          {poem.content.map((line, index) => (
            <Text key={`${poem.id}-${index}`} className="block">
              {line}
            </Text>
          ))}
        </View>
      </View>

      <View className="mt-4 rounded-2xl bg-white p-4">
        <Text className="text-sm font-semibold text-text-color">解释</Text>
        <View className="mt-2 text-sm text-secondary-gary">{poem.explanation}</View>
      </View>

      <View className="mt-4 rounded-2xl bg-white p-4">
        <Text className="text-sm font-semibold text-text-color">翻译</Text>
        <View className="mt-2 text-sm text-secondary-gary">{poem.translation}</View>
      </View>

      <View className="mt-4 flex items-center justify-between rounded-2xl bg-white p-4 text-sm text-secondary-gary">
        <View className="flex items-center gap-4">
          <Text
            onClick={() => setLiked(toggleAction('likes', poem.id))}
            className={liked ? 'text-danger' : 'text-secondary-gary'}
          >
            <Text
              className={`iconfont icon-dianzan mr-1 ${
                liked ? 'text-danger' : 'text-gray-99'
              }`}
            />
            {liked ? '已点赞' : '点赞'}
          </Text>
          <Text
            onClick={() => setFavorited(toggleAction('favorites', poem.id))}
            className={favorited ? 'text-light-yellow' : 'text-secondary-gary'}
          >
            <Text
              className={`iconfont icon-shoucang mr-1 ${
                favorited ? 'text-light-yellow' : 'text-gray-99'
              }`}
            />
            {favorited ? '已收藏' : '收藏'}
          </Text>
        </View>
        <View
          className={
            learning
              ? 'rounded-full bg-primary-100 px-2 py-1 text-primary'
              : 'rounded-full bg-gray-f8 px-2 py-1 text-secondary-gary'
          }
          onClick={() => setLearning(toggleAction('learning', poem.id))}
        >
          <Text
            className={`iconfont icon-xueyuan-xuexizhong mr-1 ${
              learning ? 'text-primary' : 'text-gray-99'
            }`}
          />
          {learning ? '学习中' : '加入学习'}
        </View>
      </View>

      <View className="mt-4 flex gap-3">
        <Button
          className="flex-1 rounded-xl bg-primary text-white shadow-sm"
          onClick={() => Taro.showToast({ title: '朗读功能待接入', icon: 'none' })}
        >
          朗读
        </Button>
        <Button
          className="flex-1 rounded-xl bg-primary-100 text-primary shadow-sm"
          onClick={() => Taro.showToast({ title: '背诵模式待接入', icon: 'none' })}
        >
          背诵
        </Button>
      </View>
    </View>
  )
}

export default Detail
