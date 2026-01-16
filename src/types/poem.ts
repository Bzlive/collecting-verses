export type PoemCategory = {
  id: string
  name: string
  icon: string
}

export type Poem = {
  id: string
  title: string
  author: string
  dynasty: string
  content: string[]
  explanation: string
  translation: string
  categoryId: string
  tags: string[]
  likeCount: number
  favoriteCount: number
  viewCount: number
}
