import { WEEKDAYS, buildMonthCells } from '../../utils/calendarUtils'
import { today } from '../../utils/dateUtils'

const chipClasses = {
  expired: 'bg-red-50 text-red-700',
  soon: 'bg-orange-50 text-orange-800',
  ok: 'bg-green-50 text-green-800',
  paid: 'bg-green-50 text-green-800',
  upcoming: 'bg-brand-light text-brand',
}

function CalendarGrid({ year, monthIndex, events }) {
  const cells = buildMonthCells(year, monthIndex)
  const now = today()

  // Grupo afatet sipas ditës: { 5: [...], 15: [...] }
  const eventsByDay = {}
  for (const event of events) {
    eventsByDay[event.day] = [...(eventsByDay[event.day] ?? []), event]
  }

  return (
    <div>
      <div className="grid grid-cols-7 gap-1.5 mb-1.5">
        {WEEKDAYS.map((weekday) => (
          <div key={weekday} className="text-center text-xs font-semibold text-muted">
            {weekday}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {cells.map((day, index) => {
          if (day === null) return <div key={`empty-${index}`} />

          const date = new Date(year, monthIndex, day)
          const isToday = date.getTime() === now.getTime()
          const isPast = date < now

          return (
            <div
              key={day}
              className={`min-h-24 min-w-0 rounded-md p-1.5 sm:p-2 ${
                isToday ? 'bg-white border-2 border-brand' : 'bg-gray-50 border border-gray-100'
              }`}
            >
              <div
                className={`text-xs sm:text-sm ${
                  isToday ? 'font-bold text-brand' : isPast ? 'font-medium text-gray-400' : 'font-medium'
                }`}
              >
                {day}
              </div>
              {(eventsByDay[day] ?? []).map((event) => (
                <div
                  key={event.id}
                  title={`${event.name} · ${event.status.label}`}
                  className={`mt-1 truncate rounded px-1.5 py-0.5 text-[11px] font-semibold ${chipClasses[event.status.key]}`}
                >
                  {event.name}
                </div>
              ))}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default CalendarGrid
