import { getArrayValue, setArrayValue, getObjectValue, setObjectValue } from '../utils/storage'

export type ActionKey = 'likes' | 'favorites' | 'learning' | 'footprints'

type ActionMetaMap = Record<string, number>

const toggleId = (ids: string[], id: string) => {
  if (ids.includes(id)) {
    return ids.filter(item => item !== id)
  }
  return [id, ...ids]
}

const getMetaKey = (key: ActionKey) => `${key}:meta`

export const getActionIds = (key: ActionKey) => getArrayValue(key)

export const getActionMetaMap = (key: ActionKey): ActionMetaMap =>
  getObjectValue<ActionMetaMap>(getMetaKey(key))

const setActionMetaMap = (key: ActionKey, map: ActionMetaMap) => {
  setObjectValue(getMetaKey(key), map)
}

export const hasAction = (key: ActionKey, id: string) => {
  const ids = getArrayValue(key)
  return ids.includes(id)
}

export const toggleAction = (key: ActionKey, id: string) => {
  const ids = toggleId(getArrayValue(key), id)
  setArrayValue(key, ids)
  if (key === 'favorites') {
    const meta = getActionMetaMap(key)
    if (ids.includes(id)) {
      meta[id] = Date.now()
    } else {
      delete meta[id]
    }
    setActionMetaMap(key, meta)
  }
  return ids.includes(id)
}

export const addFootprint = (id: string, limit = 50) => {
  const ids = getArrayValue('footprints').filter(item => item !== id)
  const next = [id, ...ids].slice(0, limit)
  setArrayValue('footprints', next)
  const meta = getActionMetaMap('footprints')
  meta[id] = Date.now()
  setActionMetaMap('footprints', meta)
  return next
}
