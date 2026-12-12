import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import StatusBadge from '../ui/StatusBadge'
import { getUpcomingStatus } from '../../utils/upcoming'

function UpcomingList({ items, onMarkPaid }) {
  return (
    <section className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <h2 className="text-lg font-semibold">Çka po vjen</h2>
        <Link to="/kalendari" className="text-sm font-medium text-brand hover:underline">
          Shiko kalendarin →
        </Link>
      </div>

      {items.length === 0 ? (
        <p className="py-6 text-sm text-muted">
          Asgjë s'po të skadon në 30 ditët e ardhshme. Gjithçka në rregull!
        </p>
      ) : (
        <ul className="divide-y divide-gray-100">
          {items.map((item) => (
            <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
              <div className="min-w-0">
                <div className="font-semibold">{item.name}</div>
                <div className="text-sm text-muted">{item.detail}</div>
              </div>

              <div className="flex items-center gap-2">
                {item.type === 'bill' && (
                  <button
                    type="button"
                    onClick={() => onMarkPaid(item.billId)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-md border border-gray-200 text-gray-700 hover:bg-green-50 hover:text-green-800 hover:border-green-200 cursor-pointer"
                  >
                    <Check size={16} />
                    E pagova
                  </button>
                )}
                <StatusBadge status={getUpcomingStatus(item)} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default UpcomingList
