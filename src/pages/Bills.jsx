import { Check, Trash2 } from 'lucide-react'
import { useData } from '../context/dataContext'
import { formatDate, getBillDueDate, getBillStatus } from '../utils/dateUtils'
import StatusBadge from '../components/ui/StatusBadge'
import StatCard from '../components/ui/StatCard'
import AddBillForm from '../components/bills/AddBillForm'

function Bills() {
  const { bills, deleteBill, toggleBillPaid } = useData()

  // Renditi sipas ditës së pagesës
  const sorted = [...bills].sort((a, b) => a.dueDay - b.dueDay)

  // Llogaritjet
  const total = bills.reduce((sum, bill) => sum + bill.amount, 0)
  const paid = bills.filter((bill) => bill.paid).reduce((sum, bill) => sum + bill.amount, 0)
  const unpaid = total - paid

  return (
    <div>
      <h1 className="text-3xl font-bold">Faturat</h1>
      <p className="text-muted mt-1">Pagesat mujore, afatet dhe sa po shpenzon.</p>

      {/* Përmbledhja  ← KËTU ËSHTË */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Totali i muajit" value={`€${total.toFixed(2)}`} />
        <StatCard label="Të paguara" value={`€${paid.toFixed(2)}`} tone="success" />
        <StatCard label="Për t'u paguar" value={`€${unpaid.toFixed(2)}`} tone="warning" />
      </div>

      <AddBillForm />

      {sorted.length === 0 ? (
        <p className="mt-6 text-muted">Nuk ke asnjë faturë. Shto të parën më lart.</p>
      ) : (
        <ul className="mt-6 bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
          {sorted.map((bill) => (
            <li key={bill.id} className="grid grid-cols-[2fr_1fr_1fr_1.3fr_auto] items-center gap-4 px-6 py-4 text-sm">
              <span className="font-semibold">{bill.name}</span>
              <span>€{bill.amount.toFixed(2)}</span>
              <span>{formatDate(getBillDueDate(bill.dueDay))}</span>
              <span>
                <StatusBadge status={getBillStatus(bill)} />
              </span>
              <div className="flex gap-1">
                <button
                  onClick={() => toggleBillPaid(bill.id)}
                  aria-label={bill.paid ? `Shëno ${bill.name} si të papaguar` : `Shëno ${bill.name} si të paguar`}
                  title={bill.paid ? 'Shëno si të papaguar' : 'Shëno si të paguar'}
                  className={`p-2 rounded-md cursor-pointer ${
                    bill.paid ? 'text-green-700 bg-green-50' : 'text-gray-500 hover:bg-green-50 hover:text-green-700'
                  }`}
                >
                  <Check size={18} />
                </button>
                <button
                  onClick={() => deleteBill(bill.id)}
                  aria-label={`Fshi ${bill.name}`}
                  className="p-2 rounded-md text-gray-500 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Bills