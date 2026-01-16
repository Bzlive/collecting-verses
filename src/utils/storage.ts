import Taro from '@tarojs/taro'

const prefix = 'cv:'

const withPrefix = (key: string) => `${prefix}${key}`

export const getArrayValue = (key: string): string[] => {
  const data = Taro.getStorageSync(withPrefix(key))
  if (Array.isArray(data)) {
    return data
  }
  return []
}

export const setArrayValue = (key: string, value: string[]) => {
  Taro.setStorageSync(withPrefix(key), value)
}

export const getObjectValue = <T extends Record<string, unknown>>(key: string): T => {
  const data = Taro.getStorageSync(withPrefix(key))
  if (data && typeof data === 'object') {
    return data as T
  }
  return {} as T
}

export const setObjectValue = (key: string, value: Record<string, unknown>) => {
  Taro.setStorageSync(withPrefix(key), value)
}
