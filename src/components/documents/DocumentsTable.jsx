import { Trash2 } from 'lucide-react'
import StatusBadge from '../ui/StatusBadge'
import { daysLeft, formatDate, formatDaysLeft, getDocumentStatus } from '../../utils/dateUtils'

const columns = 'grid grid-cols-[1.8fr_1.1fr_1.1fr_1fr_1.3fr_44px] items-center gap-4'

function DocumentsTable({ documents, selectedId, onSelect, onDelete }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-x-auto">
      <div className="min-w-[700px]">
        <div className={`${columns} px-6 py-3 bg-gray-50 border-b border-gray-200 text-xs font-semibold text-muted`}>
          <div>Dokumenti</div>
          <div>Lëshuar më</div>
          <div>Skadon më</div>
          <div>Ditë të mbetura</div>
          <div>Statusi</div>
          <div>
            <span className="sr-only">Veprime</span>
          </div>
        </div>

        {documents.length === 0 ? (
          <p className="px-6 py-8 text-sm text-muted">Asnjë dokument në këtë kategori.</p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {documents.map((doc) => (
              <li
                key={doc.id}
                className={`${columns} px-6 py-3 text-sm ${doc.id === selectedId ? 'bg-brand-light/60' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => onSelect(doc.id)}
                  className="text-left font-semibold hover:text-brand hover:underline cursor-pointer"
                >
                  {doc.name}
                </button>
                <span className="text-muted">{doc.issueDate ? formatDate(doc.issueDate) : '—'}</span>
                <span>{formatDate(doc.expiryDate)}</span>
                <span className="text-muted">{formatDaysLeft(daysLeft(doc.expiryDate))}</span>
                <span>
                  <StatusBadge status={getDocumentStatus(doc.expiryDate)} />
                </span>
                <button
                  type="button"
                  onClick={() => onDelete(doc.id)}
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
    </div>
  )
}

export default DocumentsTable
