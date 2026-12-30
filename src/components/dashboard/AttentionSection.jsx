import { Link } from 'react-router-dom'
import { ArrowRight, Check, FileText, Receipt } from 'lucide-react'
import StatusBadge from '../ui/StatusBadge'
import { getUpcomingStatus } from '../../utils/upcoming'

// Seksioni "Kërkojnë vëmendje" — artikujt urgjentë (skaduar, sot, nesër)
// me butona veprimi direkt sipas Prompt 07
function AttentionSection({ items, onMarkPaid }) {
  return (
    <section className="bg-surface border border-border rounded-xl p-6">
      <div className="flex items-center justify-between gap-2 mb-5">
        <div>
          <h2 className="text-xl font-bold">Kërkojnë vëmendje</h2>
          <p className="text-sm text-muted mt-1">{items.length} afate që s'duan me u shtyrë.</p>
        </div>
      </div>

      <ul className="flex flex-col gap-2.5">
        {items.map((item) => {
          const Icon = item.type === 'bill' ? Receipt : FileText
          return (
            <li
              key={item.id}
              className="flex flex-wrap items-center gap-3 p-4 border border-border rounded-lg"
            >
              <div className="size-10 grid place-items-center rounded-md bg-danger-soft text-danger">
                <Icon size={18} aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold">{item.name}</div>
                <div className="text-sm text-muted">{item.detail}</div>
              </div>
              <StatusBadge status={getUpcomingStatus(item)} />
              {item.type === 'bill' ? (
                <button
                  type="button"
                  onClick={() => onMarkPaid(item.billId)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-2 rounded-md bg-brand text-white hover:opacity-90 cursor-pointer"
                >
                  <Check size={16} />
                  Shëno si të paguar
                </button>
              ) : (
                <Link
                  to="/dokumentet"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-2 rounded-md bg-brand text-white hover:opacity-90"
                >
                  Përgatitu për ripërtëritje
                  <ArrowRight size={16} />
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default AttentionSection
