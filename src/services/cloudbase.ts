import Taro from '@tarojs/taro'

export const callFunction = async <T>(
  name: string,
  data?: Record<string, unknown>
): Promise<T | null> => {
  const cloud = (Taro as unknown as { cloud?: any }).cloud
  if (!cloud?.callFunction) {
    return null
  }

  try {
    const res = await cloud.callFunction({ name, data })
    return (res?.result as T) ?? null
  } catch (error) {
    return null
  }
}
