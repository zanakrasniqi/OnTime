import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { MONTH_NAMES, isBillPaid, today } from '../../utils/dateUtils'

function BillsSummary({ bills }) {
  const sorted = [...bills].sort((a, b) => a.dueDay - b.dueDay)
  const total = bills.reduce((sum, bill) => sum + bill.amount, 0)

  return (
    <section className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="flex items-center justify-between gap-2 mb-4">
        <h2 className="text-lg font-semibold">Faturat · {MONTH_NAMES[today().getMonth()]}</h2>
        <Link to="/faturat" className="text-sm font-medium text-brand hover:underline">
          Të gjitha →
        </Link>
      </div>

      {sorted.length === 0 ? (
        <p className="text-sm text-muted">Ende s'ke shtu asnjë faturë.</p>
      ) : (
        <ul className="flex flex-col gap-3 text-sm">
          {sorted.map((bill) => {
            const paid = isBillPaid(bill)
            return (
              <li key={bill.id} className="flex justify-between gap-3">
                <span className="flex items-center gap-1.5">
                  {bill.name}
                  {paid && (
                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-green-800">
                      <Check size={14} aria-hidden="true" />
                      paguar
                    </span>
                  )}
                </span>
                <span>€{bill.amount.toFixed(2)}</span>
              </li>
            )
          })}
          <li className="flex justify-between gap-3 border-t border-gray-200 pt-3 font-bold">
            <span>Totali</span>
            <span>€{total.toFixed(2)}</span>
          </li>
        </ul>
      )}
    </section>
  )
}

export default BillsSummary
