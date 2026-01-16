import { Poem, PoemCategory } from '../types/poem'

const tangIcon = require('../assets/entry/tang.png') as string
const songIcon = require('../assets/entry/song.png') as string
const mingjuIcon = require('../assets/entry/mingju.png') as string

export const categories: PoemCategory[] = [
  { id: 'tang', name: '唐诗', icon: tangIcon },
  { id: 'song', name: '宋词', icon: songIcon },
  { id: 'mingju', name: '名句', icon: mingjuIcon }
]

export const poems: Poem[] = [
  {
    id: 'p1',
    title: '静夜思',
    author: '李白',
    dynasty: '唐',
    content: ['床前明月光，', '疑是地上霜。', '举头望明月，', '低头思故乡。'],
    explanation: '诗人夜晚看月，触景生情，思念故乡。',
    translation: '明亮的月光洒在床前，像地上的霜。抬头望月，低头思乡。',
    categoryId: 'tang',
    tags: ['思乡', '月夜'],
    likeCount: 128,
    favoriteCount: 56,
    viewCount: 1234
  },
  {
    id: 'p2',
    title: '春晓',
    author: '孟浩然',
    dynasty: '唐',
    content: ['春眠不觉晓，', '处处闻啼鸟。', '夜来风雨声，', '花落知多少。'],
    explanation: '描写春晨醒来听鸟鸣、闻风雨后的落花。',
    translation: '春天睡觉不知天亮，处处听见鸟叫。昨夜风雨声，花落了多少。',
    categoryId: 'tang',
    tags: ['春天', '自然'],
    likeCount: 96,
    favoriteCount: 42,
    viewCount: 980
  },
  {
    id: 'p3',
    title: '水调歌头·明月几时有',
    author: '苏轼',
    dynasty: '宋',
    content: ['明月几时有？把酒问青天。', '不知天上宫阙，今夕是何年。'],
    explanation: '借明月抒发对人生与团圆的思考。',
    translation: '明月何时出现？举杯问青天。天上宫阙，今夜是何年？',
    categoryId: 'song',
    tags: ['中秋', '哲思'],
    likeCount: 210,
    favoriteCount: 88,
    viewCount: 1820
  },
  {
    id: 'p4',
    title: '登鹳雀楼',
    author: '王之涣',
    dynasty: '唐',
    content: ['白日依山尽，', '黄河入海流。', '欲穷千里目，', '更上一层楼。'],
    explanation: '写登高望远的开阔境界。',
    translation: '夕阳依山尽，黄河入海流。想看更远，就再登一层。',
    categoryId: 'mingju',
    tags: ['励志', '登高'],
    likeCount: 180,
    favoriteCount: 76,
    viewCount: 1502
  }
]
