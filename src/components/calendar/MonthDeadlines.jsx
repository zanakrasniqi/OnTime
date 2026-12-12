import { MONTH_SHORT } from '../../utils/dateUtils'

const toneClasses = {
  expired: 'text-red-700 font-medium',
  soon: 'text-orange-800 font-medium',
  ok: 'text-green-800',
  paid: 'text-green-800',
  upcoming: 'text-muted',
}

function EventLine({ event, monthIndex }) {
  return (
    <li>
      <div className="font-semibold">
        {event.day} {MONTH_SHORT[monthIndex]} · {event.name}
      </div>
      <div className={`text-[13px] ${toneClasses[event.status.key]}`}>
        {event.amount !== null && `€${event.amount.toFixed(2)} · `}
        {event.status.label}
      </div>
    </li>
  )
}

function MonthDeadlines({ events, monthIndex, nextMonthEvents, nextMonthIndex }) {
  return (
    <aside className="bg-white border border-gray-200 rounded-lg p-6">
      <h2 className="text-lg font-semibold mb-4">Afatet e muajit</h2>

      {events.length === 0 ? (
        <p className="text-sm text-muted">S'ka afate këtë muaj.</p>
      ) : (
        <ul className="flex flex-col gap-3.5 text-sm">
          {events.map((event) => (
            <EventLine key={event.id} event={event} monthIndex={monthIndex} />
          ))}
        </ul>
      )}

      {nextMonthEvents.length > 0 && (
        <div className="mt-5 pt-4 border-t border-gray-200">
          <div className="text-[13px] font-medium text-muted mb-2">Dokumente në muajin tjetër</div>
          <ul className="flex flex-col gap-3.5 text-sm">
            {nextMonthEvents.map((event) => (
              <EventLine key={event.id} event={event} monthIndex={nextMonthIndex} />
            ))}
          </ul>
        </div>
      )}
    </aside>
  )
}

export default MonthDeadlines
