import { useState } from 'react'
import { X } from 'lucide-react'
import { useData } from '../../context/dataContext'
import { formatDate, getDocumentStatus } from '../../utils/dateUtils'

const toneClasses = {
  expired: 'text-red-700',
  soon: 'text-orange-800',
  ok: 'text-green-800',
}

function RenewalChecklist({ document }) {
  const { addChecklistItem, toggleChecklistItem, deleteChecklistItem } = useData()
  const [label, setLabel] = useState('')

  if (!document) {
    return (
      <aside className="bg-white border border-gray-200 rounded-lg p-6 text-sm text-muted">
        Zgjedh një dokument nga tabela për me pa çka të duhet për ripërtëritje.
      </aside>
    )
  }

  const status = getDocumentStatus(document.expiryDate)
  const total = document.checklist.length
  const done = document.checklist.filter((item) => item.done).length

  function handleAdd(e) {
    e.preventDefault()
    if (!label.trim()) return
    addChecklistItem(document.id, label.trim())
    setLabel('')
  }

  return (
    <aside className="bg-white border border-gray-200 rounded-lg p-6">
      <div className={`text-xs font-bold uppercase tracking-wide ${toneClasses[status.key]}`}>
        {status.label}
      </div>
      <h2 className="mt-1 text-lg font-semibold">{document.name}</h2>
      <p className="mt-1 text-sm text-muted">
        {document.issueDate && <>Lëshuar më {formatDate(document.issueDate)} · </>}
        Skadon më {formatDate(document.expiryDate)}
      </p>
      <p className="mt-3 text-sm font-medium">Çka të duhet për ripërtëritje:</p>

      {total === 0 ? (
        <p className="mt-4 text-sm text-muted">
          Ende s'ke shtu hapa. Shto më poshtë, p.sh. "Fotografi" ose "Pagesa e taksës".
        </p>
      ) : (
        <ul className="mt-3 flex flex-col">
          {document.checklist.map((item) => (
            <li key={item.id} className="flex items-center gap-2">
              <label className="flex flex-1 items-center gap-3 min-h-10 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => toggleChecklistItem(document.id, item.id)}
                  className="size-[18px] accent-brand"
                />
                <span className={item.done ? 'line-through text-muted' : ''}>{item.label}</span>
              </label>
              <button
                type="button"
                onClick={() => deleteChecklistItem(document.id, item.id)}
                aria-label={`Hiq ${item.label}`}
                className="p-1.5 rounded-md text-gray-400 hover:bg-red-50 hover:text-red-700 cursor-pointer"
              >
                <X size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {total > 0 && (
        <div className="mt-4">
          <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-brand transition-all"
              style={{ width: `${(done / total) * 100}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-muted">
            {done} nga {total} gati
          </p>
        </div>
      )}

      <form onSubmit={handleAdd} className="mt-5 pt-4 border-t border-gray-200 flex gap-2">
        <label htmlFor="checklist-new-item" className="sr-only">Hap i ri</label>
        <input
          id="checklist-new-item"
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Shto hap të ri"
          className="flex-1 min-w-0 border border-gray-300 rounded-md px-3 py-2 text-sm"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-md bg-brand text-white text-sm font-semibold hover:opacity-90 cursor-pointer"
        >
          Shto
        </button>
      </form>
    </aside>
  )
}

export default RenewalChecklist
