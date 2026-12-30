import { useState } from 'react'
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react'
import { useData } from '../context/dataContext'
import { useAuth } from '../context/authContext'
import { ACTION_COSTS } from '../utils/subscription'
import { MONTH_NAMES, isBillPaid, monthKey, today } from '../utils/dateUtils'
import StatCard from '../components/ui/StatCard'
import AddBillForm from '../components/bills/AddBillForm'
import BillsGroupedList from '../components/bills/BillsGroupedList'
import MonthlyChart from '../components/bills/MonthlyChart'
import ConfirmDialog from '../components/ui/ConfirmDialog'

// Faturat — pamje mujore me grupime (Prompt 09)
function Bills() {
  const { bills, deleteBill, toggleBillPaid } = useData()
  const { requireAuth, trackSpending } = useAuth()
  const [showForm, setShowForm] = useState(false)
  const [toDelete, setToDelete] = useState(null)
  // Muaji aktual që po shohim (sipas Prompt 09, selektor muaji)
  const [viewDate, setViewDate] = useState(() => {
    const now = today()
    return { year: now.getFullYear(), month: now.getMonth() }
  })

  const viewKey = monthKey(new Date(viewDate.year, viewDate.month, 1))
  const isCurrentMonth = viewKey === monthKey()

  function changeMonth(step) {
    setViewDate((v) => {
      const d = new Date(v.year, v.month + step, 1)
      return { year: d.getFullYear(), month: d.getMonth() }
    })
  }

  // Totalet për muajin që po shohim
  const total = bills.reduce((sum, bill) => sum + bill.amount, 0)
  const paid = bills.filter((bill) => isBillPaid(bill, viewKey)).reduce((sum, bill) => sum + bill.amount, 0)
  const unpaid = total - paid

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
          className="inline-flex items-center gap-2 bg-surface border border-brand text-brand text-sm font-semibold px-4 py-2.5 rounded-md hover:bg-brand-light cursor-pointer"
        >
          {showForm ? <X size={16} /> : <Plus size={16} />}
          {showForm ? 'Mbyll' : 'Shto faturë'}
        </button>
      </div>

      {showForm && (
        <div className="bg-surface border border-border rounded-xl p-6">
          <AddBillForm onAdded={async () => {
            await trackSpending(ACTION_COSTS.addBill)
            setShowForm(false)
          }} />
        </div>
      )}

      {/* Selektor i muajit — i dukshëm si i Kalendarit */}
      <section className="bg-surface border border-border rounded-xl p-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => changeMonth(-1)}
          aria-label="Muaji i kaluar"
          className="size-10 grid place-items-center rounded-md border border-border hover:bg-page cursor-pointer"
        >
          <ChevronLeft size={18} />
        </button>
        <div className="text-lg font-bold">{MONTH_NAMES[viewDate.month]} {viewDate.year}</div>
        <div className="flex items-center gap-2">
          {!isCurrentMonth && (
            <button
              type="button"
              onClick={() => { const n = today(); setViewDate({ year: n.getFullYear(), month: n.getMonth() }) }}
              className="text-sm font-semibold text-brand px-3 py-1.5 rounded-md hover:bg-brand-light cursor-pointer"
            >
              Sot
            </button>
          )}
          <button
            type="button"
            onClick={() => changeMonth(1)}
            aria-label="Muaji tjetër"
            className="size-10 grid place-items-center rounded-md border border-border hover:bg-page cursor-pointer"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Totali i muajit" value={`€${total.toFixed(2)}`} />
        <StatCard label="Të paguara" value={`€${paid.toFixed(2)}`} tone="success" />
        <StatCard label="Për t'u paguar" value={`€${unpaid.toFixed(2)}`} tone="warning" />
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <div className="flex-[999_1_560px] min-w-0">
          <BillsGroupedList
            bills={bills}
            monthKey={viewKey}
            onTogglePaid={toggleBillPaid}
            onDelete={setToDelete}
          />
        </div>
        <div className="flex-[1_1_280px]">
          <MonthlyChart
            history={buildHistory(bills, viewDate)}
          />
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

// 6 muajt deri te muaji që po shohim, me totale të llogaritura prej faturave reale
function buildHistory(bills, viewDate) {
  const MONTH_SHORT = ['Jan', 'Shk', 'Mar', 'Pri', 'Maj', 'Qer', 'Korr', 'Gush', 'Sht', 'Tet', 'Nën', 'Dhj']
  const history = []
  for (let i = 5; i >= 0; i--) {
    const d = new Date(viewDate.year, viewDate.month - i, 1)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    const monthTotal = bills
      .filter((b) => !b.startDate || b.startDate.slice(0, 7) <= key)
      .reduce((s, b) => s + b.amount, 0)
    history.push({ label: MONTH_SHORT[d.getMonth()], total: monthTotal, current: i === 0 })
  }
  return history
}

export default Bills
