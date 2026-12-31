export function formatPrice(amount) {
  const numeric = Number(amount || 0)
  return `${numeric.toLocaleString('ko-KR')}원`
}

export function formatDateTime(value) {
  if (!value) return '-'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)
  return date.toLocaleString('ko-KR')
}
