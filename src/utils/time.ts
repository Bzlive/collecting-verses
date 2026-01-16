const pad = (value: number) => `${value}`.padStart(2, '0')

export const formatTime = (timestamp?: number) => {
  if (!timestamp) {
    return '--'
  }
  const date = new Date(timestamp)
  const year = date.getFullYear()
  const month = pad(date.getMonth() + 1)
  const day = pad(date.getDate())
  const hours = pad(date.getHours())
  const minutes = pad(date.getMinutes())
  return `${year}-${month}-${day} ${hours}:${minutes}`
}
