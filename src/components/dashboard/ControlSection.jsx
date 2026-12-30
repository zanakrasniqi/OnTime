import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'

// Seksioni "A është gjithçka nën kontroll?" — gjendje e qetë kur s'ka probleme
function ControlSection({ totalDocuments, totalBills, upcomingCount, paidBillsThisMonth }) {
  return (
    <section className="bg-success-soft border border-success/20 rounded-xl p-6">
      <div className="flex items-start gap-4">
        <div className="size-12 grid place-items-center rounded-lg bg-surface text-success shrink-0">
          <CheckCircle2 size={24} aria-hidden="true" />
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-bold">Gjithçka nën kontroll</h2>
          <p className="mt-1 text-sm text-ink">
            {upcomingCount === 0
              ? `Nuk ke afate të afërta. Ke ${totalDocuments} dokumente dhe ${totalBills} fatura në OnTime.`
              : `${upcomingCount} afate po vijnë. Të tjerat janë në rregull.`}
            {paidBillsThisMonth > 0 && ` Këtë muaj ke paguar ${paidBillsThisMonth} fatura.`}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to="/dokumentet" className="text-sm font-semibold text-brand hover:underline">
              Dokumentet →
            </Link>
            <span className="text-border">·</span>
            <Link to="/faturat" className="text-sm font-semibold text-brand hover:underline">
              Faturat →
            </Link>
            <span className="text-border">·</span>
            <Link to="/kalendari" className="text-sm font-semibold text-brand hover:underline">
              Kalendari →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ControlSection
