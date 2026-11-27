const currencyFormatter = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'EUR',
})

const dateFormatter = new Intl.DateTimeFormat('de-DE', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
})

const dateTimeFormatter = new Intl.DateTimeFormat('de-DE', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

export function formatCurrencyEUR(amount) {
  return currencyFormatter.format(amount || 0)
}

export function formatDateDE(isoDate) {
  if (!isoDate) return ''
  return dateFormatter.format(new Date(isoDate))
}

export function formatDateTimeDE(isoDateTime) {
  if (!isoDateTime) return ''
  return dateTimeFormatter.format(new Date(isoDateTime))
}
