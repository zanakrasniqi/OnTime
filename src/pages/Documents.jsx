import { Trash2 } from 'lucide-react'
import { useData } from '../context/dataContext'
import { daysLeft, formatDate, formatDaysLeft, getDocumentStatus } from '../utils/dateUtils'
import StatusBadge from '../components/ui/StatusBadge'
import AddDocumentForm from '../components/documents/AddDocumentForm'

function Documents() {
  const { documents, deleteDocument } = useData()

  // Renditi sipas datës: ato që skadojnë më herët dalin të parat
  const sorted = [...documents].sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))

  return (
    <div>
      <h1 className="text-3xl font-bold">Dokumentet</h1>
      <p className="text-muted mt-1">Të gjitha dokumentet e tua dhe kur skadojnë.</p>

      <AddDocumentForm />

      {sorted.length === 0 ? (
        <p className="mt-6 text-muted">Nuk ke asnjë dokument. Shto të parin më lart.</p>
      ) : (
        <ul className="mt-6 bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
          {sorted.map((doc) => (
            <li key={doc.id} className="grid grid-cols-[2fr_1fr_1fr_1.3fr_auto] items-center gap-4 px-6 py-4 text-sm">
              <span className="font-semibold">{doc.name}</span>
              <span>{formatDate(doc.expiryDate)}</span>
              <span className="text-muted">{formatDaysLeft(daysLeft(doc.expiryDate))}</span>
              <span>
                <StatusBadge status={getDocumentStatus(doc.expiryDate)} />
              </span>
              <button
                onClick={() => deleteDocument(doc.id)}
                aria-label={`Fshi ${doc.name}`}
                className="p-2 rounded-md text-gray-500 hover:bg-red-50 hover:text-red-700 cursor-pointer"
              >
                <Trash2 size={18} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Documents