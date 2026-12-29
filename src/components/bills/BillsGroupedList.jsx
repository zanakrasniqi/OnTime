import { Check, Trash2 } from 'lucide-react'
import StatusBadge from '../ui/StatusBadge'
import { daysLeft, formatDate, getBillDueDate, isBillPaid } from '../../utils/dateUtils'

const groupMeta = {
  overdue: { title: 'Të vonuara', tone: 'text-danger', empty: 'Asnjë faturë e vonuar.' },
  due: { title: "Për t'u paguar", tone: 'text-warning', empty: 'Nuk ke fatura të pa paguara këtë muaj.' },
  paid: { title: 'Të paguara', tone: 'text-success', empty: 'Ende s\'ke pa gu asnjë faturë.' },
}

// Bills të grupuara sipas Prompt 09 të dizajneres: Të vonuara, Për t'u paguar, Të paguara
function BillsGroupedList({ bills, monthKey, onTogglePaid, onDelete }) {
  const groups = { overdue: [], due: [], paid: [] }
  for (const bill of bills) {
    const paid = isBillPaid(bill, monthKey)
    const days = daysLeft(getBillDueDate(bill.dueDay))
    if (paid) groups.paid.push(bill)
    else if (days < 0) groups.overdue.push(bill)
    else groups.due.push(bill)
  }

  function statusFor(bill) {
    if (isBillPaid(bill, monthKey)) return { key: 'paid', label: 'E paguar' }
    const days = daysLeft(getBillDueDate(bill.dueDay))
    if (days < 0) return { key: 'expired', label: `E vonuar ${Math.abs(days)}d` }
    if (days === 0) return { key: 'soon', label: 'Sot' }
    if (days === 1) return { key: 'soon', label: 'Nesër' }
    if (days <= 7) return { key: 'soon', label: `Për ${days} ditë` }
    return { key: 'upcoming', label: `Për ${days} ditë` }
  }

  function renderGroup(key) {
    const list = groups[key]
    const meta = groupMeta[key]
    if (list.length === 0 && key !== 'due') return null
    const total = list.reduce((s, b) => s + b.amount, 0)
    return (
      <section key={key} className="bg-surface border border-border rounded-xl overflow-hidden">
        <header className="flex flex-wrap items-baseline justify-between gap-2 px-6 py-4 border-b border-border">
          <h3 className={`text-lg font-bold ${meta.tone}`}>{meta.title}</h3>
          <p className="text-sm text-muted">
            {list.length} {list.length === 1 ? 'faturë' : 'fatura'} · €{total.toFixed(2)}
          </p>
        </header>

        {list.length === 0 ? (
          <p className="px-6 py-8 text-sm text-muted">{meta.empty}</p>
        ) : (
          <ul className="divide-y divide-border">
            {list.map((bill) => (
              <li key={bill.id} className="flex flex-wrap items-center gap-4 px-6 py-4">
                <div className="flex-1 min-w-0">
                  <div className="font-semibold">{bill.name}</div>
                  <div className="text-sm text-muted">
                    €{bill.amount.toFixed(2)} · afati {formatDate(getBillDueDate(bill.dueDay))}
                  </div>
                </div>
                <StatusBadge status={statusFor(bill)} />
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => onTogglePaid(bill.id)}
                    aria-label={isBillPaid(bill, monthKey) ? `Shëno ${bill.name} si të papaguar` : `Shëno ${bill.name} si të paguar`}
                    className={`p-2 rounded-md cursor-pointer ${
                      isBillPaid(bill, monthKey)
                        ? 'text-success bg-success-soft'
                        : 'text-muted hover:bg-success-soft hover:text-success'
                    }`}
                  >
                    <Check size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(bill)}
                    aria-label={`Fshi ${bill.name}`}
                    className="p-2 rounded-md text-muted hover:bg-danger-soft hover:text-danger cursor-pointer"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {renderGroup('overdue')}
      {renderGroup('due')}
      {renderGroup('paid')}
    </div>
  )
}

export default BillsGroupedList
