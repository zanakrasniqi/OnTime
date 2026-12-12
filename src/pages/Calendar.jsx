import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useData } from '../context/dataContext'
import { MONTH_NAMES, today } from '../utils/dateUtils'
import { getMonthEvents } from '../utils/calendarUtils'
import CalendarGrid from '../components/calendar/CalendarGrid'
import MonthDeadlines from '../components/calendar/MonthDeadlines'

const legend = [
  { label: 'Ka skaduar / e vonuar', color: 'bg-red-600' },
  { label: 'Po afrohet', color: 'bg-orange-600' },
  { label: 'Në rregull / e paguar', color: 'bg-green-700' },
  { label: 'Faturë', color: 'bg-brand' },
]

function Calendar() {
  const { documents, bills } = useData()
  const now = today()
  const [view, setView] = useState({ year: now.getFullYear(), month: now.getMonth() })

  function changeMonth(step) {
    setView((current) => {
      const date = new Date(current.year, current.month + step, 1)
      return { year: date.getFullYear(), month: date.getMonth() }
    })
  }

  const isCurrentMonth = view.year === now.getFullYear() && view.month === now.getMonth()
  const events = getMonthEvents(documents, bills, view.year, view.month)

  // Për muajin tjetër tregojmë vetëm dokumentet (faturat përsëriten çdo muaj)
  const next = new Date(view.year, view.month + 1, 1)
  const nextMonthEvents = getMonthEvents(documents, [], next.getFullYear(), next.getMonth())

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">Kalendari</h1>
        <p className="text-muted mt-1">Të gjitha afatet e tua, ditë për ditë.</p>
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <section className="flex-[999_1_560px] min-w-0 bg-white border border-gray-200 rounded-lg p-4 sm:p-6">
          <div className="flex items-center justify-between gap-3 mb-5">
            <button
              type="button"
              onClick={() => changeMonth(-1)}
              aria-label="Muaji i kaluar"
              className="size-11 grid place-items-center rounded-md border border-gray-200 hover:bg-gray-50 cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold">
                {MONTH_NAMES[view.month]} {view.year}
              </h2>
              {!isCurrentMonth && (
                <button
                  type="button"
                  onClick={() => setView({ year: now.getFullYear(), month: now.getMonth() })}
                  className="text-sm font-medium text-brand px-2.5 py-1 rounded-md hover:bg-brand-light cursor-pointer"
                >
                  Sot
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => changeMonth(1)}
              aria-label="Muaji tjetër"
              className="size-11 grid place-items-center rounded-md border border-gray-200 hover:bg-gray-50 cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <CalendarGrid year={view.year} monthIndex={view.month} events={events} />

          <div className="mt-4 flex flex-wrap gap-4 text-[13px] text-muted">
            {legend.map((item) => (
              <span key={item.label} className="flex items-center gap-1.5">
                <span className={`size-2.5 rounded-sm ${item.color}`} />
                {item.label}
              </span>
            ))}
          </div>
        </section>

        <div className="flex-[1_1_280px]">
          <MonthDeadlines
            events={events}
            monthIndex={view.month}
            nextMonthEvents={nextMonthEvents}
            nextMonthIndex={next.getMonth()}
          />
        </div>
      </div>
    </div>
  )
}

export default Calendar
