import { billStartedBy, daysLeft, getDocumentStatus, isBillPaid, monthKey, toDateString } from './dateUtils'

export const WEEKDAYS = ['Hën', 'Mar', 'Mër', 'Enj', 'Pre', 'Sht', 'Die']

// Qelizat e kalendarit, java fillon të hënën (null = qelizë bosh)
export function buildMonthCells(year, monthIndex) {
  const firstWeekday = (new Date(year, monthIndex, 1).getDay() + 6) % 7
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()

  const cells = Array(firstWeekday).fill(null)
  for (let day = 1; day <= daysInMonth; day++) cells.push(day)
  while (cells.length % 7 !== 0) cells.push(null)
  return cells
}

// Statusi i një fature në një muaj të caktuar
function getBillStatusForMonth(bill, year, monthIndex) {
  const key = monthKey(new Date(year, monthIndex, 1))
  const currentKey = monthKey()

  if (isBillPaid(bill, key)) return { key: 'paid', label: 'E paguar' }
  if (key < currentKey) return { key: 'upcoming', label: 'Pa u shënu' }
  if (key > currentKey) return { key: 'upcoming', label: 'Faturë' }

  const days = daysLeft(toDateString(year, monthIndex, bill.dueDay))
  if (days < 0) return { key: 'expired', label: 'E vonuar' }
  if (days === 0) return { key: 'soon', label: 'Sot' }
  if (days <= 10) return { key: 'soon', label: `Për ${days} ditë` }
  return { key: 'upcoming', label: `Për ${days} ditë` }
}

// Të gjitha afatet e një muaji: dokumentet që skadojnë + faturat (përsëriten çdo muaj)
export function getMonthEvents(documents, bills, year, monthIndex) {
  const prefix = toDateString(year, monthIndex, 1).slice(0, 7)

  const documentEvents = documents
    .filter((doc) => doc.expiryDate.startsWith(prefix))
    .map((doc) => ({
      id: `doc-${doc.id}`,
      day: Number(doc.expiryDate.slice(8, 10)),
      name: doc.name,
      amount: null,
      status: getDocumentStatus(doc.expiryDate),
    }))

  // Faturat shfaqen vetëm nga muaji kur kanë fillu
  const billEvents = bills
    .filter((bill) => billStartedBy(bill, toDateString(year, monthIndex, bill.dueDay)))
    .map((bill) => ({
      id: `bill-${bill.id}`,
      day: bill.dueDay,
      name: bill.name,
      amount: bill.amount,
      status: getBillStatusForMonth(bill, year, monthIndex),
    }))

  return [...documentEvents, ...billEvents].sort((a, b) => a.day - b.day)
}
