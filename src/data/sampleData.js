// Dokumentet që skadojnë (datat në format VVVV-MM-DD)
export const documents = [
  {
    id: 1,
    name: 'Pasaporta',
    expiryDate: '2026-12-01',
    checklist: [
      { id: 1, label: 'Letërnjoftimi', done: true },
      { id: 2, label: 'Pasaporta e vjetër', done: true },
      { id: 3, label: 'Fletëpagesa e taksës', done: false },
      { id: 4, label: 'Termini në zyrë', done: false },
    ],
  },
  { id: 2, name: 'Regjistrimi i veturës', expiryDate: '2027-01-01', checklist: [] },
  { id: 3, name: 'Sigurimi i veturës', expiryDate: '2027-01-01', checklist: [] },
  { id: 4, name: 'Letërnjoftimi', expiryDate: '2028-03-12', checklist: [] },
  { id: 5, name: 'Patentë shoferi', expiryDate: '2031-06-05', checklist: [] },
]

// Faturat mujore (dueDay = dita e muajit kur duhet me u pagu)
export const bills = [
  { id: 1, name: 'Qiraja', amount: 60.0, dueDay: 5, paid: true },
  { id: 2, name: 'Interneti', amount: 19.99, dueDay: 10, paid: false },
  { id: 3, name: 'Rryma (KEDS)', amount: 48.0, dueDay: 15, paid: false },
  { id: 4, name: 'Uji', amount: 14.51, dueDay: 20, paid: false },
]

// Totali i faturave për 6 muajt e fundit (për grafikun)
export const monthlyTotals = [
  { month: 'Korr', total: 128 },
  { month: 'Gush', total: 135 },
  { month: 'Sht', total: 131 },
  { month: 'Tet', total: 139 },
  { month: 'Nën', total: 150 },
  { month: 'Dhj', total: 142.5 },
]