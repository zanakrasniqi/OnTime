import { useData } from '../context/dataContext'
import { useAuth } from '../context/authContext'
import { getGreeting, isBillPaid } from '../utils/dateUtils'
import { getUpcomingItems } from '../utils/upcoming'
import StatCard from '../components/ui/StatCard'
import AttentionSection from '../components/dashboard/AttentionSection'
import ComingNextSection from '../components/dashboard/ComingNextSection'
import ControlSection from '../components/dashboard/ControlSection'

// Ballina e re — "Qendra personale e komandës" sipas Prompt 07
// Tri pyetjet: Çka kërkon vëmendjen? Çka po vjen? A është gjithçka nën kontroll?
function Dashboard() {
  const { documents, bills, toggleBillPaid } = useData()
  const { user } = useAuth()

  const upcoming = getUpcomingItems(documents, bills)
  // Ata që kërkojnë vëmendje: skaduar ose brenda 3 ditëve
  const needsAttention = upcoming.filter((item) => item.days <= 3)
  // Të tjerat brenda 30 ditëve
  const comingNext = upcoming.filter((item) => item.days > 3)

  const monthTotal = bills.reduce((sum, bill) => sum + bill.amount, 0)
  const paidBillsThisMonth = bills.filter((bill) => isBillPaid(bill)).length
  const monthUnpaid = bills.filter((bill) => !isBillPaid(bill)).reduce((sum, bill) => sum + bill.amount, 0)

  const today = new Date().toLocaleDateString('sq-AL', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <div className="flex flex-col gap-8">
      {/* Përshëndetja me datën e sotme lokale (sq-AL) */}
      <div>
        <p className="text-xs uppercase tracking-wider text-muted font-semibold">{today}</p>
        <h1 className="mt-1 text-3xl font-bold">{getGreeting()}, {user.name.split(' ')[0]}</h1>
      </div>

      {/* Tri treguesit kryesorë (jo më shumë se tre, sipas Prompt 07) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Kërkojnë vëmendje"
          value={needsAttention.length}
          tone={needsAttention.length > 0 ? 'danger' : 'default'}
        />
        <StatCard
          label="Faturat për t'u paguar"
          value={`€${monthUnpaid.toFixed(2)}`}
          tone={monthUnpaid > 0 ? 'warning' : 'default'}
        />
        <StatCard
          label="Totali i muajit"
          value={`€${monthTotal.toFixed(2)}`}
        />
      </div>

      {/* Pyetja 1: Çka kërkon vëmendjen? */}
      {needsAttention.length > 0 ? (
        <AttentionSection items={needsAttention} onMarkPaid={toggleBillPaid} />
      ) : (
        <ControlSection
          totalDocuments={documents.length}
          totalBills={bills.length}
          upcomingCount={comingNext.length}
          paidBillsThisMonth={paidBillsThisMonth}
        />
      )}

      {/* Pyetja 2: Çka po vjen më pas? */}
      {comingNext.length > 0 && <ComingNextSection items={comingNext} />}

      {/* Shteti bosh: kur s'ka asgjë */}
      {documents.length === 0 && bills.length === 0 && (
        <section className="bg-surface border border-border rounded-xl p-8 text-center">
          <h2 className="text-xl font-bold">Fillo nga këtu</h2>
          <p className="mt-2 text-muted">
            Ende s'ke shtu asgjë. Shto dokumentin ose faturën e parë me butonin më poshtë djathtas.
          </p>
        </section>
      )}
    </div>
  )
}

export default Dashboard
