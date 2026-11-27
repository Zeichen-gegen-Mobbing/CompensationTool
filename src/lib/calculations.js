import {
  LINE_ITEM_TYPE,
  AUFWANDSENTSCHAEDIGUNG_TYPES,
  REISEKOSTEN_TYPES,
  DAY_TYPE,
  RATES,
  WAIVER_TYPE,
} from '../data/constants'

export function calculateLineItemAmount(item) {
  switch (item.type) {
    case LINE_ITEM_TYPE.FAHRTKOSTEN_PKW:
      return (Number(item.km) || 0) * RATES.KM_RATE
    case LINE_ITEM_TYPE.FAHRTKOSTEN_OEPNV:
      return Number(item.amount) || 0
    case LINE_ITEM_TYPE.VERPFLEGUNG:
      return item.dayType === DAY_TYPE.VOLLER_TAG
        ? RATES.VERPFLEGUNG_VOLLER_TAG
        : RATES.VERPFLEGUNG_AN_ABREISETAG
    case LINE_ITEM_TYPE.WORKSHOP:
      return item.parentsEvening
        ? RATES.WORKSHOP_MIT_ELTERNABEND
        : RATES.WORKSHOP_OHNE_ELTERNABEND
    case LINE_ITEM_TYPE.PRAEVENTION:
      return (Number(item.minutes) || 0) * RATES.PRAEVENTION_PRO_MINUTE
    case LINE_ITEM_TYPE.SEMINAR:
      return (Number(item.minutes) || 0) * RATES.SEMINAR_PRO_MINUTE
    case LINE_ITEM_TYPE.INTERVENTION:
      return (Number(item.interventionCount) || 0) * RATES.INTERVENTION_PRO_STUECK
    default:
      return 0
  }
}

export function calculateReportTotals(report) {
  const lineItems = report.lineItems || []

  const aufwandsentschaedigung = lineItems
    .filter((item) => AUFWANDSENTSCHAEDIGUNG_TYPES.includes(item.type))
    .reduce((sum, item) => sum + calculateLineItemAmount(item), 0)

  const reisekosten = lineItems
    .filter((item) => REISEKOSTEN_TYPES.includes(item.type))
    .reduce((sum, item) => sum + calculateLineItemAmount(item), 0)

  const total = aufwandsentschaedigung + reisekosten

  const waiver = report.waiver || { type: WAIVER_TYPE.NONE, amount: 0 }
  let donationAmount = 0
  if (waiver.type === WAIVER_TYPE.FULL) {
    donationAmount = total
  } else if (waiver.type === WAIVER_TYPE.PARTIAL) {
    donationAmount = Math.min(Math.max(Number(waiver.amount) || 0, 0), total)
  }
  const payoutAmount = total - donationAmount

  return {
    aufwandsentschaedigung,
    reisekosten,
    total,
    donationAmount,
    payoutAmount,
  }
}
