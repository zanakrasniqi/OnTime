import { useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { ArrowLeft, Check, Circle, Plus, Sparkles, X } from 'lucide-react'
import { useData } from '../context/dataContext'
import { daysLeft, formatDate, getDocumentStatus } from '../utils/dateUtils'
import { DOCUMENT_CATEGORIES, RENEWAL_TEMPLATES } from '../utils/documentCategories'
import StatusBadge from '../components/ui/StatusBadge'

// Renewal Assistant — signature feature sipas Prompt 12
// "Përgatitu për ripërtëritje" — jo vetëm kujtesë e datës, por ndihmës i vërtetë
function Renewal() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { documents, addChecklistItem, toggleChecklistItem, deleteChecklistItem } = useData()
  const [newLabel, setNewLabel] = useState('')

  const document = documents.find((d) => String(d.id) === String(id))
  if (!document) {
    return (
      <div className="bg-surface border border-border rounded-xl p-8 text-center">
        <p className="text-muted">Ky dokument nuk u gjet.</p>
        <Link to="/dokumentet" className="inline-block mt-4 text-sm font-semibold text-brand hover:underline">
          ← Kthehu te Dokumentet
        </Link>
      </div>
    )
  }

  const status = getDocumentStatus(document.expiryDate)
  const days = daysLeft(document.expiryDate)
  const done = document.checklist.filter((i) => i.done).length
  const total = document.checklist.length
  const category = DOCUMENT_CATEGORIES[document.category ?? 'tjetër']
  const suggestedItems = RENEWAL_TEMPLATES[document.category ?? 'tjetër'] ?? []
  const CategoryIcon = category.icon

  // Faza e ripërtëritjes sipas progresit (Prompt 12)
  const stage = total === 0 ? 'planifikim' : done < total ? 'përgatitje' : 'gati'

  function handleAdd(e) {
    e.preventDefault()
    if (!newLabel.trim()) return
    addChecklistItem(document.id, newLabel.trim())
    setNewLabel('')
  }

  function addSuggested(label) {
    if (document.checklist.some((i) => i.label === label)) return
    addChecklistItem(document.id, label)
  }

  return (
    <div className="flex flex-col gap-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-ink self-start cursor-pointer"
      >
        <ArrowLeft size={16} />
        Mbrapa
      </button>

      <div className="flex flex-wrap items-start gap-4">
        <div className="size-14 grid place-items-center rounded-lg bg-brand-light text-brand shrink-0">
          <CategoryIcon size={26} aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs uppercase tracking-wider text-muted font-semibold">Përgatitu për ripërtëritje</p>
          <h1 className="mt-1 text-3xl font-bold">{document.name}</h1>
          <p className="mt-1 text-sm text-muted">
            {category.label} · Skadon më {formatDate(document.expiryDate)}
            {days >= 0 && ` (për ${days} ditë)`}
          </p>
        </div>
        <StatusBadge status={status} />
      </div>

      {/* Fazat (Prompt 12) */}
      <section className="bg-surface border border-border rounded-xl p-6">
        <h2 className="text-sm uppercase tracking-wider font-bold text-muted">Faza</h2>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
          {['planifikim', 'përgatitje', 'gati'].map((s, i) => {
            const active = s === stage
            const passed = ['planifikim', 'përgatitje', 'gati'].indexOf(stage) >= i
            return (
              <div key={s} className={`p-3 rounded-lg border ${active ? 'border-brand bg-brand-light' : passed ? 'border-success bg-success-soft' : 'border-border'}`}>
                <div className={`text-xs font-semibold ${active ? 'text-brand' : passed ? 'text-success' : 'text-muted'}`}>
                  {i + 1}. {s === 'planifikim' ? 'Planifikim' : s === 'përgatitje' ? 'Përgatitje' : 'Gati për ripërtëritje'}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Lista e hapave (checklist) */}
      <section className="bg-surface border border-border rounded-xl p-6">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h2 className="text-lg font-bold">Çka të duhet</h2>
          {total > 0 && (
            <span className="text-sm text-muted">
              {done} nga {total} gati
            </span>
          )}
        </div>

        {total > 0 && (
          <div className="h-2 rounded-full bg-page overflow-hidden mb-4">
            <div
              className="h-full rounded-full bg-brand transition-all"
              style={{ width: `${(done / total) * 100}%` }}
            />
          </div>
        )}

        {total === 0 ? (
          <p className="text-sm text-muted mb-4">Shto hapat që të duhen për me e ripërtëri këtë dokument.</p>
        ) : (
          <ul className="flex flex-col gap-1 mb-4">
            {document.checklist.map((item) => (
              <li key={item.id} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleChecklistItem(document.id, item.id)}
                  aria-label={item.done ? 'Shëno si të pakryer' : 'Shëno si të kryer'}
                  className="flex-1 flex items-center gap-3 p-3 rounded-lg hover:bg-page text-left cursor-pointer"
                >
                  {item.done ? (
                    <Check size={18} className="text-success" />
                  ) : (
                    <Circle size={18} className="text-muted" />
                  )}
                  <span className={item.done ? 'line-through text-muted' : ''}>{item.label}</span>
                </button>
                <button
                  type="button"
                  onClick={() => deleteChecklistItem(document.id, item.id)}
                  aria-label={`Hiq ${item.label}`}
                  className="p-2 rounded-md text-muted hover:bg-danger-soft hover:text-danger cursor-pointer"
                >
                  <X size={16} />
                </button>
              </li>
            ))}
          </ul>
        )}

        <form onSubmit={handleAdd} className="flex gap-2">
          <input
            type="text"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            placeholder="Shto hap të ri (p.sh. Fotografi biometrike)"
            className="flex-1 border border-border rounded-md px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-md bg-brand text-white text-sm font-semibold hover:opacity-90 cursor-pointer"
          >
            Shto
          </button>
        </form>
      </section>

      {/* Sugjerimet (jo kërkesa zyrtare; etiketa "sugjerim") */}
      {suggestedItems.length > 0 && (
        <section className="bg-surface border border-border rounded-xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={18} className="text-brand" />
            <h2 className="text-lg font-bold">Sugjerime</h2>
          </div>
          <p className="text-sm text-muted mb-4">
            Hapa që njerëzit e tjerë kanë përdor për {category.label.toLowerCase()}. Nuk janë kërkesa zyrtare, por pikënisje e mirë.
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestedItems.map((label) => {
              const already = document.checklist.some((i) => i.label === label)
              return (
                <button
                  key={label}
                  type="button"
                  disabled={already}
                  onClick={() => addSuggested(label)}
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-2 rounded-md border cursor-pointer ${
                    already
                      ? 'border-border bg-page text-muted cursor-not-allowed'
                      : 'border-brand text-brand hover:bg-brand-light'
                  }`}
                >
                  <Plus size={14} />
                  {label}
                  {already && ' ✓'}
                </button>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}

export default Renewal
