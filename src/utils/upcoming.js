import { billStartedBy, daysLeft, formatDate, getBillDueDate, isBillPaid } from './dateUtils'

// Dokumentet dhe faturat e papaguara që skadojnë brenda `withinDays` ditëve
// (përfshin edhe ato që kanë skaduar), të renditura sipas datës
export function getUpcomingItems(documents, bills, withinDays = 30) {
  const documentItems = documents
    .map((doc) => ({ doc, days: daysLeft(doc.expiryDate) }))
    .filter(({ days }) => days <= withinDays)
    .map(({ doc, days }) => ({
      id: `doc-${doc.id}`,
      type: 'document',
      name: doc.name,
      days,
      detail: `Dokument · ${days < 0 ? 'skadoi' : 'skadon'} më ${formatDate(doc.expiryDate)}`,
    }))

  const billItems = bills
    .filter((bill) => !isBillPaid(bill))
    .map((bill) => {
      const dueDate = getBillDueDate(bill.dueDay)
      return {
        id: `bill-${bill.id}`,
        billId: bill.id,
        type: 'bill',
        name: bill.name,
        days: daysLeft(dueDate),
        started: billStartedBy(bill, dueDate),
        detail: `Faturë · €${bill.amount.toFixed(2)} · afati ${formatDate(dueDate)}`,
      }
    })
    .filter((item) => item.days <= withinDays && item.started)

  return [...documentItems, ...billItems].sort((a, b) => a.days - b.days)
}

// Etiketa për listën "Çka po vjen"
export function getUpcomingStatus(item) {
  if (item.days < 0) {
    return { key: 'expired', label: item.type === 'bill' ? 'E vonuar' : 'Ka skaduar' }
  }
  if (item.days === 0) return { key: 'soon', label: 'Sot' }
  if (item.days === 1) return { key: 'soon', label: 'Nesër' }
  const key = item.type === 'document' || item.days <= 10 ? 'soon' : 'upcoming'
  return { key, label: `Për ${item.days} ditë` }
}
