export const MONTH_NAMES = [
  'Janar', 'Shkurt', 'Mars', 'Prill', 'Maj', 'Qershor',
  'Korrik', 'Gusht', 'Shtator', 'Tetor', 'Nëntor', 'Dhjetor',
]

export const MONTH_SHORT = [
  'Jan', 'Shk', 'Mar', 'Pri', 'Maj', 'Qer',
  'Korr', 'Gush', 'Sht', 'Tet', 'Nën', 'Dhj',
]

// E kthen tekstin "2026-12-01" në datë (pa probleme me zonën kohore)
export function parseDate(dateString) {
  const [year, month, day] = dateString.split('-').map(Number)
  return new Date(year, month - 1, day)
}

// Data e sotme në mesnatë, që llogaritjet me qenë të sakta
export function today() {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

// Data e sotme si tekst, p.sh. "2026-12-14" (vlera parazgjedhje për fushat e datës)
export function todayString() {
  const now = today()
  return toDateString(now.getFullYear(), now.getMonth(), now.getDate())
}

// (2026, 11, 5) → "2026-12-05"  (muaji fillon nga 0, si te Date)
export function toDateString(year, monthIndex, day) {
  const month = String(monthIndex + 1).padStart(2, '0')
  return `${year}-${month}-${String(day).padStart(2, '0')}`
}

// Çelësi i muajit, p.sh. "2026-12". Me të ruajmë cilat fatura janë paguar në cilin muaj
export function monthKey(date = today()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

// Sa ditë kanë mbetur deri në një datë (negativ = ka kaluar)
export function daysLeft(dateString) {
  const msPerDay = 1000 * 60 * 60 * 24
  return Math.round((parseDate(dateString) - today()) / msPerDay)
}

// "2026-12-01" → "01.12.2026"
export function formatDate(dateString) {
  const [year, month, day] = dateString.split('-')
  return `${day}.${month}.${year}`
}

// 25 → "25 ditë", 1600 → "4 vjet"
export function formatDaysLeft(days) {
  if (days < 0) return '—'
  if (days === 0) return 'Sot'
  if (days === 1) return '1 ditë'
  if (days > 730) return `${Math.floor(days / 365)} vjet`
  return `${days} ditë`
}

// Përshëndetja sipas orës
export function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Mirëmëngjes'
  if (hour < 18) return 'Mirëdita'
  return 'Mirëmbrëma'
}

// Statusi i dokumentit sipas ditëve të mbetura
export function getDocumentStatus(expiryDate) {
  const days = daysLeft(expiryDate)
  if (days < 0) return { key: 'expired', label: 'Ka skaduar' }
  if (days <= 30) return { key: 'soon', label: 'Afër skadimit' }
  return { key: 'ok', label: 'Në rregull' }
}

// Data e faturës në muajin e dhënë (p.sh. dueDay 15 → "2026-12-15")
export function getBillDueDate(dueDay, date = today()) {
  return toDateString(date.getFullYear(), date.getMonth(), dueDay)
}

// A është paguar fatura në këtë muaj?
export function isBillPaid(bill, key = monthKey()) {
  return (bill.paidMonths ?? []).includes(key)
}

// A kishte fillu fatura deri në këtë datë? (fatura e shtuar më 28 s'është e vonuar për afatin e 12-të)
export function billStartedBy(bill, dateString) {
  return !bill.startDate || bill.startDate <= dateString
}

// Statusi i faturës për muajin aktual
export function getBillStatus(bill) {
  if (isBillPaid(bill)) return { key: 'paid', label: 'E paguar' }
  const dueDate = getBillDueDate(bill.dueDay)
  if (!billStartedBy(bill, dueDate)) return { key: 'upcoming', label: 'Nga muaji tjetër' }
  const days = daysLeft(dueDate)
  if (days < 0) return { key: 'expired', label: 'E vonuar' }
  if (days === 0) return { key: 'soon', label: 'Sot' }
  if (days === 1) return { key: 'soon', label: 'Nesër' }
  if (days <= 10) return { key: 'soon', label: `Për ${days} ditë` }
  return { key: 'upcoming', label: `Për ${days} ditë` }
}
