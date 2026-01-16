import { useState } from 'react'
import { View, Text, Input, Button } from '@tarojs/components'
import { searchPoems } from '../../services/poems'
import { Poem } from '../../types/poem'
import PoemCard from '../../components/PoemCard'

const Search = () => {
  const [keyword, setKeyword] = useState('')
  const [list, setList] = useState<Poem[]>([])
  const [loading, setLoading] = useState(false)

  const handleSearch = async () => {
    setLoading(true)
    const data = await searchPoems(keyword)
    setList(data)
    setLoading(false)
  }

  return (
    <View className="min-h-screen px-4 pb-6 pt-4">
      <View className="flex items-center gap-2 rounded-2xl bg-white p-3">
        <Input
          className="flex-1 text-sm text-slate-800"
          placeholder="输入关键词"
          value={keyword}
          onInput={event => setKeyword(event.detail.value)}
        />
        <Button
          size="mini"
          className="rounded-full bg-slate-900 text-white"
          onClick={handleSearch}
        >
          搜索
        </Button>
      </View>

      <View className="mt-4 text-xs text-slate-500">
        {loading ? '搜索中...' : `共 ${list.length} 条结果`}
      </View>

      <View className="mt-4 flex flex-col gap-3">
        {list.map(item => (
          <PoemCard key={item.id} poem={item} />
        ))}
      </View>

      {!loading && list.length === 0 ? (
        <View className="mt-8 text-center text-sm text-slate-500">
          暂无匹配结果
        </View>
      ) : null}
    </View>
  )
}

export default Search
