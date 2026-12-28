import { billStartedBy, daysLeft, formatDate, isBillPaid, monthKey, today, toDateString } from './dateUtils'

// Afatet që bien NESËR: dokumentet që skadojnë dhe faturat e papaguara
export function getTomorrowReminders(documents, bills) {
  const now = today()
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
  const tomorrowString = toDateString(tomorrow.getFullYear(), tomorrow.getMonth(), tomorrow.getDate())

  const documentReminders = documents
    .filter((doc) => daysLeft(doc.expiryDate) === 1)
    .map((doc) => ({
      key: `doc-${doc.id}-${tomorrowString}`,
      text: `${doc.name} skadon nesër (${formatDate(doc.expiryDate)})`,
    }))

  // Faturat i krahasojmë me ditën e nesërme, sepse nesër mund të jetë muaj tjetër (31 → 1)
  const billReminders = bills
    .filter(
      (bill) =>
        bill.dueDay === tomorrow.getDate() &&
        billStartedBy(bill, tomorrowString) &&
        !isBillPaid(bill, monthKey(tomorrow))
    )
    .map((bill) => ({
      key: `bill-${bill.id}-${tomorrowString}`,
      text: `${bill.name} duhet me u pagu nesër (€${bill.amount.toFixed(2)})`,
    }))

  return [...documentReminders, ...billReminders]
}
