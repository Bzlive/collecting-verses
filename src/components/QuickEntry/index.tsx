import { View, Text, Image } from '@tarojs/components'
import { PoemCategory } from '../../types/poem'

type Props = {
  categories: PoemCategory[]
  onSelect: (category: PoemCategory) => void
}

const QuickEntry = ({ categories, onSelect }: Props) => {
  return (
    <View className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
      {categories.map(item => (
        <View
          key={item.id}
          className="flex-1 items-center"
          onClick={() => onSelect(item)}
        >
          <View className="mx-auto h-11 w-11 items-center justify-center rounded-full bg-primary-100">
            <Image className="h-7 w-7" mode="aspectFit" src={item.icon} />
          </View>
          <Text className="mt-2 text-xs text-text-color">{item.name}</Text>
        </View>
      ))}
    </View>
  )
}

export default QuickEntry
