export function formatPrice(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function getDiscountPercent(original, current) {
  if (!original || original <= current) return null
  return Math.round(((original - current) / original) * 100)
}