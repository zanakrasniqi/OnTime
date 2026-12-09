import { useData } from '../context/dataContext'
import { formatDate, getBillDueDate, getBillStatus } from '../utils/dateUtils'
import StatusBadge from '../components/ui/StatusBadge'

function Bills() {
    const { bills } = useData()
  return (
    <div>
      <h1 className="text-3xl font-bold">Faturat</h1>
      <p className="text-muted mt-1">Pagesat mujore, afatet dhe sa po shpenzon.</p>

      <ul className="mt-6 bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
        {bills.map((bill) => (
          <li key={bill.id} className="grid grid-cols-4 items-center gap-4 px-6 py-4 text-sm">
            <span className="font-semibold">{bill.name}</span>
            <span>€{bill.amount.toFixed(2)}</span>
            <span>{formatDate(getBillDueDate(bill.dueDay))}</span>
            <span>
              <StatusBadge status={getBillStatus(bill)} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Bills