import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FileText, Receipt, Search, X } from 'lucide-react'
import { useData } from '../../context/dataContext'
import { daysLeft, formatDate, getBillDueDate } from '../../utils/dateUtils'

function GlobalSearch({ open, onClose }) {
  const navigate = useNavigate()
  const { documents, bills } = useData()
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)

  useEffect(() => { if (open && inputRef.current) inputRef.current.focus() }, [open])
  if (!open) return null

  const q = query.trim().toLowerCase()
  const docResults = documents.filter((d) => d.name.toLowerCase().includes(q))
  const billResults = bills.filter((b) => b.name.toLowerCase().includes(q))
  const results = [
    ...docResults.map((d) => ({
      type: 'doc', id: d.id, name: d.name,
      detail: `Dokument · skadon më ${formatDate(d.expiryDate)}`,
      href: daysLeft(d.expiryDate) <= 30 ? `/dokumentet/${d.id}/pergatit` : '/dokumentet',
    })),
    ...billResults.map((b) => ({
      type: 'bill', id: b.id, name: b.name,
      detail: `Faturë · €${b.amount.toFixed(2)} · afati ${formatDate(getBillDueDate(b.dueDay))}`,
      href: '/faturat',
    })),
  ].slice(0, 20)

  function handleKey(e) {
    if (e.key === 'Escape') { onClose(); return }
    if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIndex((i) => Math.min(i + 1, results.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIndex((i) => Math.max(i - 1, 0)) }
    if (e.key === 'Enter' && results[activeIndex]) { navigate(results[activeIndex].href); onClose() }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 pt-24" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Kërko në OnTime"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-surface rounded-xl shadow-xl overflow-hidden"
      >
        <div className="flex items-center gap-3 p-4 border-b border-border">
          <Search size={20} className="text-muted shrink-0" />
          <input
            ref={inputRef} type="text" value={query}
            onChange={(e) => { setQuery(e.target.value); setActiveIndex(0) }}
            onKeyDown={handleKey}
            placeholder="Kërko dokument ose faturë…"
            className="flex-1 min-w-0 text-base outline-none bg-transparent"
          />
          <kbd className="hidden sm:inline-block text-xs font-mono px-2 py-0.5 bg-page border border-border rounded">Esc</kbd>
          <button type="button" onClick={onClose} aria-label="Mbyll" className="p-1.5 rounded-md text-muted hover:bg-page cursor-pointer sm:hidden">
            <X size={18} />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto">
          {query === '' ? (
            <div className="p-6 text-sm text-muted">
              Shkruaj për me kërku. Përdor ↑↓ për me lëvizë dhe Enter për me hap.
            </div>
          ) : results.length === 0 ? (
            <div className="p-6 text-sm text-muted">
              S'ka rezultat për "<span className="text-ink">{query}</span>".
            </div>
          ) : (
            <ul className="py-2">
              {results.map((r, i) => {
                const Icon = r.type === 'bill' ? Receipt : FileText
                return (
                  <li key={`${r.type}-${r.id}`}>
                    <button type="button"
                      onClick={() => { navigate(r.href); onClose() }}
                      onMouseEnter={() => setActiveIndex(i)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left cursor-pointer ${
                        i === activeIndex ? 'bg-brand-light' : 'hover:bg-page'
                      }`}
                    >
                      <div className="size-9 grid place-items-center rounded-md bg-page text-ink-soft shrink-0">
                        <Icon size={16} aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold">{r.name}</div>
                        <div className="text-xs text-muted">{r.detail}</div>
                      </div>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

export default GlobalSearch
