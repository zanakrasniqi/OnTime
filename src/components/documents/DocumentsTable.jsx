import { Link } from 'react-router-dom'
import { Sparkles, Trash2 } from 'lucide-react'
import StatusBadge from '../ui/StatusBadge'
import { daysLeft, formatDate, formatDaysLeft, getDocumentStatus } from '../../utils/dateUtils'
import { DOCUMENT_CATEGORIES } from '../../utils/documentCategories'

// Tabela e dokumenteve me kategori, veprim "Përgatitu për ripërtëritje" (Prompt 08 + 12)
function DocumentsTable({ documents, onDelete }) {
  if (documents.length === 0) {
    return (
      <div className="bg-surface border border-border rounded-xl p-8 text-center">
        <p className="text-muted">Asnjë dokument në këtë kategori.</p>
      </div>
    )
  }

  return (
    <div className="bg-surface border border-border rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-page text-xs font-semibold text-muted">
            <tr>
              <th className="text-left px-6 py-3">Dokumenti</th>
              <th className="text-left px-6 py-3">Skadon më</th>
              <th className="text-left px-6 py-3">Ditë të mbetura</th>
              <th className="text-left px-6 py-3">Statusi</th>
              <th className="text-left px-6 py-3"><span className="sr-only">Veprime</span></th>
            </tr>
          </thead>
          <tbody>
            {documents.map((doc) => {
              const status = getDocumentStatus(doc.expiryDate)
              const days = daysLeft(doc.expiryDate)
              const category = DOCUMENT_CATEGORIES[doc.category ?? 'tjetër']
              const Icon = category.icon
              const needsAttention = status.key !== 'ok'
              return (
                <tr key={doc.id} className="border-t border-border">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="size-9 grid place-items-center rounded-md bg-brand-light text-brand shrink-0">
                        <Icon size={16} aria-hidden="true" />
                      </div>
                      <div>
                        <div className="font-semibold">{doc.name}</div>
                        <div className="text-xs text-muted">{category.label}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">{formatDate(doc.expiryDate)}</td>
                  <td className="px-6 py-4 text-muted">{formatDaysLeft(days)}</td>
                  <td className="px-6 py-4"><StatusBadge status={status} /></td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 justify-end">
                      {needsAttention && (
                        <Link
                          to={`/dokumentet/${doc.id}/pergatit`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md bg-brand text-white hover:opacity-90"
                        >
                          <Sparkles size={14} />
                          Përgatitu
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => onDelete(doc)}
                        aria-label={`Fshi ${doc.name}`}
                        className="p-2 rounded-md text-muted hover:bg-danger-soft hover:text-danger cursor-pointer"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DocumentsTable
