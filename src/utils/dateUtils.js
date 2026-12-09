// E kthen tekstin "2026-12-01" në datë (pa probleme me zonën kohore)
export function parseDate(dateString) {
  const [year, month, day] = dateString.split('-').map(Number)
  return new Date(year, month - 1, day)
}

// Data e sotme në mesnatë, që llogaritjet me qenë të sakta
function today() {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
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

// Statusi i dokumentit sipas ditëve të mbetura
export function getDocumentStatus(expiryDate) {
  const days = daysLeft(expiryDate)
  if (days < 0) return { key: 'expired', label: 'Ka skaduar' }
  if (days <= 30) return { key: 'soon', label: 'Afër skadimit' }
  return { key: 'ok', label: 'Në rregull' }
}

// Data e faturës në këtë muaj (p.sh. dueDay 15 → "2026-12-15")
export function getBillDueDate(dueDay) {
  const now = today()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(dueDay).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

// Statusi i faturës
export function getBillStatus(bill) {
  if (bill.paid) return { key: 'paid', label: 'E paguar' }
  const days = daysLeft(getBillDueDate(bill.dueDay))
  if (days < 0) return { key: 'expired', label: 'E vonuar' }
  if (days === 0) return { key: 'soon', label: 'Sot' }
  if (days <= 10) return { key: 'soon', label: `Për ${days} ditë` }
  return { key: 'upcoming', label: `Për ${days} ditë` }
}