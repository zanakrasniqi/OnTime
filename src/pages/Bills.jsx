import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { useData } from '../context/dataContext'
import { useAuth } from '../context/authContext'
import { ACTION_COSTS } from '../utils/subscription'
import { MONTH_SHORT, isBillPaid, monthKey, today } from '../utils/dateUtils'
import StatCard from '../components/ui/StatCard'
import AddBillForm from '../components/bills/AddBillForm'
import BillsTable from '../components/bills/BillsTable'
import MonthlyChart from '../components/bills/MonthlyChart'
import ConfirmDialog from '../components/ui/ConfirmDialog'

function Bills() {
  const { bills, deleteBill, toggleBillPaid } = useData()
  const [showForm, setShowForm] = useState(false)
  // Fatura që po pret konfirmimin për fshirje
  const [toDelete, setToDelete] = useState(null)
  const { requireAuth, trackSpending } = useAuth()

  // Renditi sipas ditës së pagesës
  const sorted = [...bills].sort((a, b) => a.dueDay - b.dueDay)

  // Llogaritjet për muajin aktual
  const total = bills.reduce((sum, bill) => sum + bill.amount, 0)
  const paid = bills.filter((bill) => isBillPaid(bill)).reduce((sum, bill) => sum + bill.amount, 0)
  const unpaid = total - paid

  // Grafiku: 5 muajt e kaluar + muaji aktual (live)
  const now = today()
  // Totali i çdo muaji = shuma e faturave që kishin fillu deri në atë muaj (nga startDate)
  const history = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1)
    const key = monthKey(date)
    const monthTotal = bills
      .filter((bill) => !bill.startDate || bill.startDate.slice(0, 7) <= key)
      .reduce((sum, bill) => sum + bill.amount, 0)
    return { label: MONTH_SHORT[date.getMonth()], total: monthTotal, current: index === 5 }
  })

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Faturat</h1>
          <p className="text-muted mt-1">Pagesat mujore, afatet dhe sa po shpenzon.</p>
        </div>
        <button
          type="button"
          onClick={() => (showForm ? setShowForm(false) : requireAuth(() => setShowForm(true)))}
          className="inline-flex items-center gap-2 bg-white border border-brand text-brand text-sm font-semibold px-4 py-2.5 rounded-md hover:bg-brand-light cursor-pointer"
        >
          {showForm ? <X size={16} /> : <Plus size={16} />}
          {showForm ? 'Mbyll' : 'Shto faturë'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <AddBillForm onAdded={async () => {
            await trackSpending(ACTION_COSTS.addBill)
            setShowForm(false)
          }} />
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Totali i muajit" value={`€${total.toFixed(2)}`} />
        <StatCard label="Të paguara" value={`€${paid.toFixed(2)}`} tone="success" />
        <StatCard label="Për t'u paguar" value={`€${unpaid.toFixed(2)}`} tone="warning" />
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <div className="flex-[999_1_560px] min-w-0">
          <BillsTable bills={sorted} onTogglePaid={toggleBillPaid} onDelete={setToDelete} />
        </div>
        <div className="flex-[1_1_300px]">
          <MonthlyChart history={history} />
        </div>
      </div>

      {toDelete && (
        <ConfirmDialog
          title="Fshi faturën"
          message={`A je i sigurt që don me e fshi faturën "${toDelete.name}"? Ky veprim s'mund të kthehet mbrapsht.`}
          confirmLabel="Po, fshije"
          onConfirm={() => deleteBill(toDelete.id)}
          onClose={() => setToDelete(null)}
        />
      )}
    </div>
  )
}

export default Bills
