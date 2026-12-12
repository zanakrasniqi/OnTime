import { Link } from 'react-router-dom'
import { getDocumentStatus } from '../../utils/dateUtils'

const toneClasses = {
  expired: 'text-red-700',
  soon: 'text-orange-800',
  ok: 'text-green-800',
}

function DocumentsSummary({ documents }) {
  const sorted = [...documents].sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))
  const shown = sorted.slice(0, 5)
  const hiddenCount = sorted.length - shown.length

  return (
    <section className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="flex items-center justify-between gap-2 mb-4">
        <h2 className="text-lg font-semibold">Dokumentet</h2>
        <Link to="/dokumentet" className="text-sm font-medium text-brand hover:underline">
          Të gjitha →
        </Link>
      </div>

      {shown.length === 0 ? (
        <p className="text-sm text-muted">Ende s'ke shtu asnjë dokument.</p>
      ) : (
        <ul className="flex flex-col gap-3 text-sm">
          {shown.map((doc) => {
            const status = getDocumentStatus(doc.expiryDate)
            return (
              <li key={doc.id} className="flex justify-between gap-3">
                <span>{doc.name}</span>
                <span className={`font-semibold ${toneClasses[status.key]}`}>
                  {status.label} · {doc.expiryDate.slice(0, 4)}
                </span>
              </li>
            )
          })}
        </ul>
      )}

      {hiddenCount > 0 && <p className="mt-3 text-sm text-muted">+ {hiddenCount} të tjera</p>}
    </section>
  )
}

export default DocumentsSummary
