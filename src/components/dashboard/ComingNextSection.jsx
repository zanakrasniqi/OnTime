import { Link } from 'react-router-dom'
import StatusBadge from '../ui/StatusBadge'
import { getUpcomingStatus } from '../../utils/upcoming'

// Seksioni "Çka po vjen më pas" — afatet brenda 30 ditëve (jo urgjente)
function ComingNextSection({ items }) {
  return (
    <section className="bg-surface border border-border rounded-xl p-6">
      <div className="flex items-center justify-between gap-2 mb-5">
        <h2 className="text-xl font-bold">Çka po vjen më pas</h2>
        <Link to="/kalendari" className="text-sm font-semibold text-brand hover:underline inline-flex items-center gap-1">
          Shiko kalendarin →
        </Link>
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-muted">S'ka asgjë tjetër brenda 30 ditëve.</p>
      ) : (
        <ul className="divide-y divide-border">
          {items.map((item) => (
            <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
              <div className="min-w-0">
                <div className="font-semibold">{item.name}</div>
                <div className="text-sm text-muted">{item.detail}</div>
              </div>
              <StatusBadge status={getUpcomingStatus(item)} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ComingNextSection
