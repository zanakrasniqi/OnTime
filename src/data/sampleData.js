import { monthKey } from '../utils/dateUtils'

// Dokumentet: kur janë lëshuar dhe kur skadojnë (datat në format VVVV-MM-DD)
export const documents = [
  {
    id: 1,
    name: 'Pasaporta',
    issueDate: '2016-12-01',
    expiryDate: '2026-12-01',
    checklist: [
      { id: 1, label: 'Letërnjoftimi', done: true },
      { id: 2, label: 'Pasaporta e vjetër', done: true },
      { id: 3, label: 'Fletëpagesa e taksës', done: false },
      { id: 4, label: 'Termini në zyrë', done: false },
    ],
  },
  { id: 2, name: 'Regjistrimi i veturës', issueDate: '2026-01-01', expiryDate: '2027-01-01', checklist: [] },
  { id: 3, name: 'Sigurimi i veturës', issueDate: '2026-01-01', expiryDate: '2027-01-01', checklist: [] },
  { id: 4, name: 'Letërnjoftimi', issueDate: '2018-03-12', expiryDate: '2028-03-12', checklist: [] },
  { id: 5, name: 'Patentë shoferi', issueDate: '2021-06-05', expiryDate: '2031-06-05', checklist: [] },
]

// Faturat mujore
// dueDay = dita e muajit kur duhet me u pagu
// startDate = që kur e paguan këtë faturë
// paidMonths = muajt kur është paguar, p.sh. ["2026-12"]
export const bills = [
  { id: 1, name: 'Qiraja', amount: 60.0, dueDay: 5, startDate: '2025-09-01', paidMonths: [monthKey()] },
  { id: 2, name: 'Interneti', amount: 19.99, dueDay: 10, startDate: '2024-03-10', paidMonths: [] },
  { id: 3, name: 'Rryma (KEDS)', amount: 48.0, dueDay: 15, startDate: '2025-09-01', paidMonths: [] },
  { id: 4, name: 'Uji', amount: 14.51, dueDay: 20, startDate: '2025-09-01', paidMonths: [] },
]

// Totali i faturave në 5 muajt e kaluar (për grafikun), nga më i vjetri te më i riu
export const pastMonthTotals = [128, 135, 131, 139, 150]
