import { useData } from '../context/dataContext'
import { daysLeft, formatDate, formatDaysLeft, getDocumentStatus } from '../utils/dateUtils'
import StatusBadge from '../components/ui/StatusBadge'

function Documents() {
    const { documents } = useData()
  return (
    <div>
      <h1 className="text-3xl font-bold">Dokumentet</h1>
      <p className="text-muted mt-1">Të gjitha dokumentet e tua dhe kur skadojnë.</p>

      <ul className="mt-6 bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
        {documents.map((doc) => (
          <li key={doc.id} className="grid grid-cols-4 items-center gap-4 px-6 py-4 text-sm">
            <span className="font-semibold">{doc.name}</span>
            <span>{formatDate(doc.expiryDate)}</span>
            <span className="text-muted">{formatDaysLeft(daysLeft(doc.expiryDate))}</span>
            <span>
              <StatusBadge status={getDocumentStatus(doc.expiryDate)} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Documents