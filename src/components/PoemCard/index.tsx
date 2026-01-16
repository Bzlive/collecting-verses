import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { Poem } from '../../types/poem'
import { hasAction, toggleAction } from '../../services/actions'
import { useState } from 'react'

type Props = {
  poem: Poem
  showActions?: boolean
}

const PoemCard = ({ poem, showActions = true }: Props) => {
  const [liked, setLiked] = useState(hasAction('likes', poem.id))
  const [favorited, setFavorited] = useState(hasAction('favorites', poem.id))
  const [learning, setLearning] = useState(hasAction('learning', poem.id))
  const [likeCount, setLikeCount] = useState(poem.likeCount)
  const [favoriteCount, setFavoriteCount] = useState(poem.favoriteCount)

  const handleToggle = (
    key: 'likes' | 'favorites' | 'learning',
    setter: (value: boolean) => void,
    countSetter?: (updater: (value: number) => number) => void
  ) => {
    const next = toggleAction(key, poem.id)
    setter(next)
    if (countSetter) {
      countSetter(value => Math.max(0, value + (next ? 1 : -1)))
    }
  }

  return (
    <View
      className="rounded-2xl bg-white p-4 shadow-sm transition active:scale-[0.99]"
      onClick={() =>
        Taro.navigateTo({
          url: `/pages/detail/index?id=${poem.id}`
        })
      }
    >
      <View className="flex items-baseline justify-between">
        <Text className="text-base font-semibold text-text-color">
          {poem.title}
        </Text>
        <Text className="text-xs text-secondary-gary">
          {poem.dynasty} · {poem.author}
        </Text>
      </View>
      <View className="mt-2 text-sm text-secondary-gary">
        {poem.content.slice(0, 2).join('')}
      </View>
      {showActions ? (
        <View className="mt-3 flex items-center justify-between text-xs">
          <View className="flex items-center gap-3 text-secondary-gary">
            <View
              className="flex items-center gap-1"
              onClick={event => {
                event.stopPropagation()
                handleToggle('likes', setLiked, setLikeCount)
              }}
            >
              <Text
                className={`iconfont icon-dianzan ${
                  liked ? 'text-danger' : 'text-gray-99'
                }`}
              />
              <Text className={liked ? 'text-danger' : 'text-gray-99'}>
                {likeCount}
              </Text>
            </View>
            <View
              className="flex items-center gap-1"
              onClick={event => {
                event.stopPropagation()
                handleToggle('favorites', setFavorited, setFavoriteCount)
              }}
            >
              <Text
                className={`iconfont icon-shoucang ${
                  favorited ? 'text-light-yellow' : 'text-gray-99'
                }`}
              />
              <Text className={favorited ? 'text-light-yellow' : 'text-gray-99'}>
                {favoriteCount}
              </Text>
            </View>
            <View className="flex items-center gap-1 text-gray-99">
              <Text className="iconfont icon-liulan" />
              <Text>{poem.viewCount}</Text>
            </View>
          </View>
          <View
            className={
              learning
                ? 'rounded-full bg-primary-100 px-2 py-1 text-primary'
                : 'rounded-full bg-gray-f8 px-2 py-1 text-secondary-gary'
            }
            onClick={event => {
              event.stopPropagation()
              handleToggle('learning', setLearning)
            }}
          >
            <Text
              className={`iconfont icon-xueyuan-xuexizhong mr-1 ${
                learning ? 'text-primary' : 'text-gray-99'
              }`}
            />
            {learning ? '学习中' : '加入学习'}
          </View>
        </View>
      ) : null}
    </View>
  )
}

export default PoemCard
