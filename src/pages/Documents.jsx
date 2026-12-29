import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { useData } from '../context/dataContext'
import { useAuth } from '../context/authContext'
import { ACTION_COSTS, canAddDocument, nextHigherTier } from '../utils/subscription'
import { getDocumentStatus } from '../utils/dateUtils'
import AddDocumentForm from '../components/documents/AddDocumentForm'
import DocumentFilters from '../components/documents/DocumentFilters'
import DocumentsTable from '../components/documents/DocumentsTable'
import LimitReachedDialog from '../components/subscription/LimitReachedDialog'
import ConfirmDialog from '../components/ui/ConfirmDialog'

function Documents() {
  const { documents, deleteDocument } = useData()
  const { user, requireAuth, trackSpending } = useAuth()
  const [filter, setFilter] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [toDelete, setToDelete] = useState(null)
  const [showLimit, setShowLimit] = useState(false)

  const sorted = [...documents]
    .sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))
    .map((doc) => ({ ...doc, statusKey: getDocumentStatus(doc.expiryDate).key }))

  const counts = {
    all: sorted.length,
    ok: sorted.filter((d) => d.statusKey === 'ok').length,
    soon: sorted.filter((d) => d.statusKey === 'soon').length,
    expired: sorted.filter((d) => d.statusKey === 'expired').length,
  }

  const visible = filter === 'all' ? sorted : sorted.filter((d) => d.statusKey === filter)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dokumentet</h1>
          <p className="text-muted mt-1">Të gjitha dokumentet e tua dhe kur skadojnë.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (showForm) { setShowForm(false); return }
            requireAuth(() => {
              if (!canAddDocument(user.tier, documents.length)) setShowLimit(true)
              else setShowForm(true)
            })
          }}
          className="inline-flex items-center gap-2 bg-surface border border-brand text-brand text-sm font-semibold px-4 py-2.5 rounded-md hover:bg-brand-light cursor-pointer"
        >
          {showForm ? <X size={16} /> : <Plus size={16} />}
          {showForm ? 'Mbyll' : 'Shto dokument'}
        </button>
      </div>

      {showForm && (
        <div className="bg-surface border border-border rounded-xl p-6">
          <AddDocumentForm onAdded={async () => {
            await trackSpending(ACTION_COSTS.addDocument)
            setShowForm(false)
            setFilter('all')
          }} />
        </div>
      )}

      <DocumentFilters value={filter} counts={counts} onChange={setFilter} />

      <DocumentsTable documents={visible} onDelete={setToDelete} />

      {toDelete && (
        <ConfirmDialog
          title="Fshi dokumentin"
          message={`A je i sigurt që don me e fshi dokumentin "${toDelete.name}"? Ky veprim s'mund të kthehet mbrapsht.`}
          confirmLabel="Po, fshije"
          onConfirm={() => deleteDocument(toDelete.id)}
          onClose={() => setToDelete(null)}
        />
      )}
      {showLimit && (
        <LimitReachedDialog
          currentTier={user.tier}
          suggestedTier={nextHigherTier(user.tier) ?? user.tier}
          onClose={() => setShowLimit(false)}
        />
      )}
    </div>
  )
}

export default Documents
