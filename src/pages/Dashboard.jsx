import { useData } from '../context/dataContext'
import { daysLeft, getGreeting } from '../utils/dateUtils'
import { getUpcomingItems } from '../utils/upcoming'
import StatCard from '../components/ui/StatCard'
import UpcomingList from '../components/dashboard/UpcomingList'
import DocumentsSummary from '../components/dashboard/DocumentsSummary'
import BillsSummary from '../components/dashboard/BillsSummary'

function Dashboard() {
  const { documents, bills, toggleBillPaid } = useData()

  // Gjithçka llogaritet nga të dhënat, kështu që ndryshon sapo shton/fshin diçka
  const upcoming = getUpcomingItems(documents, bills)
  const comingSoon = upcoming.filter((item) => item.days >= 0).length
  const expired = documents.filter((doc) => daysLeft(doc.expiryDate) < 0).length
  const monthTotal = bills.reduce((sum, bill) => sum + bill.amount, 0)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">{getGreeting()}!</h1>
        <p className="text-muted mt-1">Ja çka po të vjen në 30 ditët e ardhshme.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Po afrohen (30 ditë)" value={comingSoon} />
        <StatCard label="Kanë skaduar" value={expired} tone={expired > 0 ? 'danger' : 'default'} />
        <StatCard label="Faturat këtë muaj" value={`€${monthTotal.toFixed(2)}`} />
      </div>

      <UpcomingList items={upcoming} onMarkPaid={toggleBillPaid} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DocumentsSummary documents={documents} />
        <BillsSummary bills={bills} />
      </div>
    </div>
  )
}

export default Dashboard
