import { View, Text, Swiper, SwiperItem, Image } from '@tarojs/components'

const bannerImages = [
  require('../../assets/banner/banner-1.png'),
  require('../../assets/banner/banner-2.png'),
  require('../../assets/banner/banner-3.png')
]

const Banner = () => {
  return (
    <View className="relative overflow-hidden rounded-2xl bg-primary text-white">
      <Swiper autoplay circular className="h-36">
        {bannerImages.map((src, index) => (
          <SwiperItem key={`banner-${index}`}>
            <Image className="h-36 w-full" mode="aspectFill" src={src} />
          </SwiperItem>
        ))}
      </Swiper>
      <View className="absolute left-4 top-4">
        <Text className="text-lg font-semibold">今日推荐</Text>
        <View className="mt-1 text-xs text-white-80">
          采一段诗意，存一份心境
        </View>
      </View>
    </View>
  )
}

export default Banner
