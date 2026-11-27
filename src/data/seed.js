import { newId } from '../lib/id'
import {
  REPORT_STATUS,
  LINE_ITEM_TYPE,
  ROLE,
  WAIVER_TYPE,
  DAY_TYPE,
} from './constants'

function daysAgoISO(days) {
  const d = new Date()
  d.setDate(d.getDate() - days)
  return d.toISOString().slice(0, 10)
}

function nowISO() {
  return new Date().toISOString()
}

function historyEntry(status, daysAgo, note) {
  const d = new Date()
  d.setDate(d.getDate() - daysAgo)
  return { status, timestamp: d.toISOString(), note: note || '' }
}

export function createDefaultProfile() {
  return {
    role: ROLE.MENTOR,
    iban: 'DE89 3704 0044 0532 0130 00',
    bic: 'COBADEFFXXX',
  }
}

export function createSeedReports() {
  const schoolYear = '2025/2026'

  const draft = {
    id: newId(),
    status: REPORT_STATUS.ENTWURF,
    createdAt: daysAgoISO(2) + 'T09:00:00.000Z',
    updatedAt: nowISO(),
    submittedAt: null,
    statusHistory: [historyEntry(REPORT_STATUS.ENTWURF, 2, 'Abrechnung angelegt')],
    waiver: { type: WAIVER_TYPE.NONE, amount: 0 },
    lineItems: [
      {
        id: newId(),
        type: LINE_ITEM_TYPE.WORKSHOP,
        createdAt: nowISO(),
        location: 'Musterstadt',
        school: 'Gymnasium Musterstadt',
        class: '8b',
        date: daysAgoISO(2),
        schoolYear,
        parentsEvening: true,
        role: ROLE.MENTOR,
      },
      {
        id: newId(),
        type: LINE_ITEM_TYPE.FAHRTKOSTEN_PKW,
        createdAt: nowISO(),
        date: daysAgoISO(2),
        from: 'Hamburg',
        to: 'Gymnasium Musterstadt',
        km: 48,
      },
    ],
  }

  const submitted = {
    id: newId(),
    status: REPORT_STATUS.EINGEREICHT,
    createdAt: daysAgoISO(9) + 'T09:00:00.000Z',
    updatedAt: daysAgoISO(5) + 'T09:00:00.000Z',
    submittedAt: daysAgoISO(5) + 'T09:00:00.000Z',
    statusHistory: [
      historyEntry(REPORT_STATUS.ENTWURF, 9, 'Abrechnung angelegt'),
      historyEntry(REPORT_STATUS.EINGEREICHT, 5, 'Zur Prüfung eingereicht'),
    ],
    waiver: { type: WAIVER_TYPE.NONE, amount: 0 },
    lineItems: [
      {
        id: newId(),
        type: LINE_ITEM_TYPE.INTERVENTION,
        createdAt: nowISO(),
        location: 'Nordstadt',
        school: 'Realschule Nordstadt',
        class: '9a',
        schoolYear,
        interventionCount: 3,
      },
      {
        id: newId(),
        type: LINE_ITEM_TYPE.FAHRTKOSTEN_OEPNV,
        createdAt: nowISO(),
        date: daysAgoISO(5),
        from: 'Hamburg',
        to: 'Nordstadt',
        amount: 24.8,
        km: 62,
        ticketFileName: 'db_fahrkarte.pdf',
      },
      {
        id: newId(),
        type: LINE_ITEM_TYPE.VERPFLEGUNG,
        createdAt: nowISO(),
        date: daysAgoISO(5),
        dayType: DAY_TYPE.AN_ABREISETAG,
      },
    ],
  }

  const forwarded = {
    id: newId(),
    status: REPORT_STATUS.WEITERGELEITET_AN_VORSTAND,
    createdAt: daysAgoISO(20) + 'T09:00:00.000Z',
    updatedAt: daysAgoISO(12) + 'T09:00:00.000Z',
    submittedAt: daysAgoISO(15) + 'T09:00:00.000Z',
    statusHistory: [
      historyEntry(REPORT_STATUS.ENTWURF, 20, 'Abrechnung angelegt'),
      historyEntry(REPORT_STATUS.EINGEREICHT, 15, 'Zur Prüfung eingereicht'),
      historyEntry(REPORT_STATUS.WEITERGELEITET_AN_VORSTAND, 12, 'Zur Freigabe an den Vorstand weitergeleitet'),
    ],
    waiver: { type: WAIVER_TYPE.PARTIAL, amount: 20 },
    lineItems: [
      {
        id: newId(),
        type: LINE_ITEM_TYPE.SEMINAR,
        createdAt: nowISO(),
        schoolOrInstitution: 'Gesamtschule Seeblick',
        date: daysAgoISO(15),
        minutes: 180,
      },
      {
        id: newId(),
        type: LINE_ITEM_TYPE.PRAEVENTION,
        createdAt: nowISO(),
        location: 'Seeblick',
        institution: 'Jugendzentrum Seeblick',
        date: daysAgoISO(14),
        minutes: 90,
      },
    ],
  }

  const paid = {
    id: newId(),
    status: REPORT_STATUS.AUSGEZAHLT,
    createdAt: daysAgoISO(60) + 'T09:00:00.000Z',
    updatedAt: daysAgoISO(40) + 'T09:00:00.000Z',
    submittedAt: daysAgoISO(55) + 'T09:00:00.000Z',
    statusHistory: [
      historyEntry(REPORT_STATUS.ENTWURF, 60, 'Abrechnung angelegt'),
      historyEntry(REPORT_STATUS.EINGEREICHT, 55, 'Zur Prüfung eingereicht'),
      historyEntry(REPORT_STATUS.WEITERGELEITET_AN_VORSTAND, 48, 'Zur Freigabe an den Vorstand weitergeleitet'),
      historyEntry(REPORT_STATUS.AUSGEZAHLT, 40, 'Auszahlung veranlasst'),
    ],
    waiver: { type: WAIVER_TYPE.NONE, amount: 0 },
    lineItems: [
      {
        id: newId(),
        type: LINE_ITEM_TYPE.WORKSHOP,
        createdAt: nowISO(),
        location: 'Am Park',
        school: 'Grundschule Am Park',
        class: '4a',
        date: daysAgoISO(55),
        schoolYear,
        parentsEvening: false,
        role: ROLE.SOCIAL_VISIONARY,
      },
      {
        id: newId(),
        type: LINE_ITEM_TYPE.FAHRTKOSTEN_PKW,
        createdAt: nowISO(),
        date: daysAgoISO(55),
        from: 'Hamburg',
        to: 'Am Park',
        km: 22,
      },
    ],
  }

  const rejected = {
    id: newId(),
    status: REPORT_STATUS.ABGELEHNT,
    createdAt: daysAgoISO(30) + 'T09:00:00.000Z',
    updatedAt: daysAgoISO(25) + 'T09:00:00.000Z',
    submittedAt: daysAgoISO(28) + 'T09:00:00.000Z',
    statusHistory: [
      historyEntry(REPORT_STATUS.ENTWURF, 30, 'Abrechnung angelegt'),
      historyEntry(REPORT_STATUS.EINGEREICHT, 28, 'Zur Prüfung eingereicht'),
      historyEntry(REPORT_STATUS.ABGELEHNT, 25, 'Angaben zur Einrichtung unvollständig'),
    ],
    waiver: { type: WAIVER_TYPE.NONE, amount: 0 },
    lineItems: [
      {
        id: newId(),
        type: LINE_ITEM_TYPE.PRAEVENTION,
        createdAt: nowISO(),
        location: 'Talweg',
        institution: 'Oberschule Talweg',
        date: daysAgoISO(28),
        minutes: 60,
      },
    ],
  }

  return [draft, submitted, forwarded, paid, rejected]
}
