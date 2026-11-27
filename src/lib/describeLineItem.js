import { LINE_ITEM_TYPE, DAY_TYPE_LABELS, ROLE_LABELS } from '../data/constants'
import { formatDateDE } from './format'

export function getLineItemDate(item) {
  return item.date || null
}

export function describeLineItem(item) {
  switch (item.type) {
    case LINE_ITEM_TYPE.FAHRTKOSTEN_PKW:
      return `${formatDateDE(item.date)} · ${item.from || '?'} → ${item.to || '?'} · ${item.km ?? 0} km`
    case LINE_ITEM_TYPE.FAHRTKOSTEN_OEPNV:
      return `${formatDateDE(item.date)} · ${item.from || '?'} → ${item.to || '?'} · ${item.km ?? 0} km (Statistik) · Ticket: ${
        item.ticketFileName || '–'
      }`
    case LINE_ITEM_TYPE.VERPFLEGUNG:
      return `${formatDateDE(item.date)} · ${DAY_TYPE_LABELS[item.dayType] || ''}`
    case LINE_ITEM_TYPE.WORKSHOP:
      return `${item.school || ''}, Klasse ${item.class || '-'} · ${item.location || ''} · ${formatDateDE(
        item.date
      )} · Schuljahr ${item.schoolYear || ''} · ${item.parentsEvening ? 'mit Elternabend' : 'ohne Elternabend'} · ${
        ROLE_LABELS[item.role] || ''
      }`
    case LINE_ITEM_TYPE.PRAEVENTION:
      return `${item.institution || ''} · ${item.location || ''} · ${formatDateDE(item.date)} · ${
        item.minutes ?? 0
      } Min.`
    case LINE_ITEM_TYPE.SEMINAR:
      return `${item.schoolOrInstitution || ''} · ${formatDateDE(item.date)} · ${item.minutes ?? 0} Min.`
    case LINE_ITEM_TYPE.INTERVENTION:
      return `${item.school || ''}, Klasse ${item.class || '-'} · ${item.location || ''} · Schuljahr ${
        item.schoolYear || ''
      } · ${item.interventionCount ?? 0}x Intervention`
    default:
      return ''
  }
}
