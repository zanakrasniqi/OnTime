import { useEffect, useState } from 'react'
import { Bell, X } from 'lucide-react'
import { useData } from '../../context/dataContext'
import { getTomorrowReminders } from '../../utils/reminders'

const NOTIFIED_KEY = 'ontime-notified'
const ONE_HOUR = 60 * 60 * 1000

function loadNotified() {
  try {
    return JSON.parse(localStorage.getItem(NOTIFIED_KEY)) ?? []
  } catch {
    return []
  }
}

// Njoftimet e browser-it ekzistojnë vetëm në disa browser-a
function getPermission() {
  return 'Notification' in window ? Notification.permission : 'unsupported'
}

// Shirit kujtese nën navbar + njoftim i browser-it, 1 ditë para afatit
function ReminderBanner() {
  const { documents, bills } = useData()
  const [permission, setPermission] = useState(getPermission)
  const [dismissed, setDismissed] = useState(false)
  // Rifreskohet çdo orë, që kujtesat të ndryshojnë edhe kur app-i mbetet hapur pas mesnate
  const [, setTick] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setTick((t) => t + 1), ONE_HOUR)
    return () => clearInterval(timer)
  }, [])

  const reminders = getTomorrowReminders(documents, bills)

  // Njoftimi i browser-it: një herë për çdo afat (çelësat ruhen në localStorage)
  useEffect(() => {
    if (permission !== 'granted') return
    const notified = loadNotified()
    const fresh = reminders.filter((reminder) => !notified.includes(reminder.key))
    if (fresh.length === 0) return

    fresh.forEach((reminder) => new Notification('OnTime: kujtesë', { body: reminder.text }))
    localStorage.setItem(NOTIFIED_KEY, JSON.stringify([...notified, ...fresh.map((r) => r.key)]))
  })

  async function enableNotifications() {
    setPermission(await Notification.requestPermission())
  }

  if (reminders.length === 0 || dismissed) return null

  return (
    <div role="status" className="bg-orange-50 border-b border-orange-200">
      <div className="max-w-6xl mx-auto px-8 py-3 flex flex-wrap items-center gap-3 text-sm text-orange-900">
        <Bell size={18} aria-hidden="true" className="shrink-0" />
        <div className="flex-1 min-w-48">
          <span className="font-semibold">Kujtesë: </span>
          {reminders.map((reminder) => reminder.text).join(' · ')}
        </div>

        {permission === 'default' && (
          <button
            type="button"
            onClick={enableNotifications}
            className="px-3 py-1.5 rounded-md border border-orange-300 bg-white font-semibold hover:bg-orange-100 cursor-pointer"
          >
            Aktivizo njoftimet
          </button>
        )}

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Mbyll kujtesën"
          className="p-1.5 rounded-md hover:bg-orange-100 cursor-pointer"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  )
}

export default ReminderBanner
