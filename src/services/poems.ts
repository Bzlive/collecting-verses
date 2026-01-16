import { Poem, PoemCategory } from '../types/poem'
import { categories, poems } from '../mock/poems'
import { callFunction } from './cloudbase'

const delay = (time = 200) =>
  new Promise(resolve => {
    setTimeout(resolve, time)
  })

export const fetchCategories = async (): Promise<PoemCategory[]> => {
  const remote = await callFunction<PoemCategory[]>('getCategories')
  if (remote) {
    return remote
  }
  await delay()
  return categories
}

export const fetchRecommendPoems = async (): Promise<Poem[]> => {
  const remote = await callFunction<Poem[]>('getRecommendPoems')
  if (remote) {
    return remote
  }
  await delay()
  return poems.slice(0, 3)
}

export const fetchPoemsByCategory = async (categoryId: string): Promise<Poem[]> => {
  const remote = await callFunction<Poem[]>('getPoemsByCategory', { categoryId })
  if (remote) {
    return remote
  }
  await delay()
  return poems.filter(item => item.categoryId === categoryId)
}

export const fetchPoemsByIds = async (ids: string[]): Promise<Poem[]> => {
  const remote = await callFunction<Poem[]>('getPoemsByIds', { ids })
  if (remote) {
    return remote
  }
  await delay()
  return poems.filter(item => ids.includes(item.id))
}

export const fetchPoemDetail = async (id: string): Promise<Poem | null> => {
  const remote = await callFunction<Poem>('getPoemDetail', { id })
  if (remote) {
    return remote
  }
  await delay()
  return poems.find(item => item.id === id) ?? null
}

export const searchPoems = async (keyword: string): Promise<Poem[]> => {
  const remote = await callFunction<Poem[]>('searchPoems', { keyword })
  if (remote) {
    return remote
  }
  await delay()
  if (!keyword.trim()) {
    return []
  }
  const lower = keyword.trim().toLowerCase()
  return poems.filter(item => {
    const content = item.content.join('')
    return (
      item.title.toLowerCase().includes(lower) ||
      item.author.toLowerCase().includes(lower) ||
      content.toLowerCase().includes(lower) ||
      item.tags.some(tag => tag.toLowerCase().includes(lower))
    )
  })
}
