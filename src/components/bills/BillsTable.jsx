import { Check, Trash2 } from 'lucide-react'
import StatusBadge from '../ui/StatusBadge'
import { formatDate, getBillDueDate, getBillStatus, isBillPaid } from '../../utils/dateUtils'

const columns = 'grid grid-cols-[1.6fr_1.1fr_0.9fr_1.1fr_1.3fr_88px] items-center gap-4'

function BillsTable({ bills, onTogglePaid, onDelete }) {
  const total = bills.reduce((sum, bill) => sum + bill.amount, 0)

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-x-auto">
      <div className="min-w-[720px]">
        <div className={`${columns} px-6 py-3 bg-gray-50 border-b border-gray-200 text-xs font-semibold text-muted`}>
          <div>Fatura</div>
          <div>Fillon më</div>
          <div>Shuma</div>
          <div>Afati</div>
          <div>Statusi</div>
          <div>
            <span className="sr-only">Veprime</span>
          </div>
        </div>

        {bills.length === 0 ? (
          <p className="px-6 py-8 text-sm text-muted">Nuk ke asnjë faturë. Shto të parën.</p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {bills.map((bill) => {
              const paid = isBillPaid(bill)
              return (
                <li key={bill.id} className={`${columns} px-6 py-3 text-sm`}>
                  <div>
                    <div className="font-semibold">{bill.name}</div>
                    <div className="text-xs text-muted">Çdo muaj, më {bill.dueDay}</div>
                  </div>
                  <span className="text-muted">{bill.startDate ? formatDate(bill.startDate) : '—'}</span>
                  <span>€{bill.amount.toFixed(2)}</span>
                  <span>{formatDate(getBillDueDate(bill.dueDay))}</span>
                  <span>
                    <StatusBadge status={getBillStatus(bill)} />
                  </span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => onTogglePaid(bill.id)}
                      aria-label={paid ? `Shëno ${bill.name} si të papaguar` : `Shëno ${bill.name} si të paguar`}
                      title={paid ? 'Shëno si të papaguar' : 'Shëno si të paguar'}
                      className={`p-2 rounded-md cursor-pointer ${
                        paid ? 'text-green-700 bg-green-50' : 'text-gray-500 hover:bg-green-50 hover:text-green-700'
                      }`}
                    >
                      <Check size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(bill.id)}
                      aria-label={`Fshi ${bill.name}`}
                      className="p-2 rounded-md text-gray-500 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </li>
              )
            })}
            <li className={`${columns} px-6 py-4 text-sm font-bold`}>
              <span>Totali</span>
              <span />
              <span>€{total.toFixed(2)}</span>
            </li>
          </ul>
        )}
      </div>
    </div>
  )
}

export default BillsTable
