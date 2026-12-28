import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { useData } from '../context/dataContext'
import { useAuth } from '../context/authContext'
import { ACTION_COSTS, canAddDocument, nextHigherTier } from '../utils/subscription'
import LimitReachedDialog from '../components/subscription/LimitReachedDialog'
import { getDocumentStatus } from '../utils/dateUtils'
import AddDocumentForm from '../components/documents/AddDocumentForm'
import DocumentFilters from '../components/documents/DocumentFilters'
import DocumentsTable from '../components/documents/DocumentsTable'
import RenewalChecklist from '../components/documents/RenewalChecklist'
import ConfirmDialog from '../components/ui/ConfirmDialog'

function Documents() {
  const { documents, deleteDocument } = useData()
  const [filter, setFilter] = useState('all')
  const [selectedId, setSelectedId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  // Dokumenti që po pret konfirmimin për fshirje
  const [toDelete, setToDelete] = useState(null)
  const { user, requireAuth, trackSpending } = useAuth()
  const [showLimit, setShowLimit] = useState(false)

  // Renditi sipas datës dhe shto statusin te secili
  const sorted = [...documents]
    .sort((a, b) => a.expiryDate.localeCompare(b.expiryDate))
    .map((doc) => ({ ...doc, statusKey: getDocumentStatus(doc.expiryDate).key }))

  const counts = {
    all: sorted.length,
    ok: sorted.filter((doc) => doc.statusKey === 'ok').length,
    soon: sorted.filter((doc) => doc.statusKey === 'soon').length,
    expired: sorted.filter((doc) => doc.statusKey === 'expired').length,
  }

  const visible = filter === 'all' ? sorted : sorted.filter((doc) => doc.statusKey === filter)

  // Nëse s'ke zgjedhë asnjë, shfaqet i pari që ka nevojë për vëmendje
  const selected =
    sorted.find((doc) => doc.id === selectedId) ??
    sorted.find((doc) => doc.statusKey !== 'ok') ??
    sorted[0] ??
    null

  function handleAdded(id) {
    setShowForm(false)
    setFilter('all')
    setSelectedId(id)
  }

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
              if (!canAddDocument(user.tier, documents.length)) {
                setShowLimit(true)
              } else {
                setShowForm(true)
              }
            })
          }}
          className="inline-flex items-center gap-2 bg-white border border-brand text-brand text-sm font-semibold px-4 py-2.5 rounded-md hover:bg-brand-light cursor-pointer"
        >
          {showForm ? <X size={16} /> : <Plus size={16} />}
          {showForm ? 'Mbyll' : 'Shto dokument'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <AddDocumentForm onAdded={async (id) => {
            await trackSpending(ACTION_COSTS.addDocument)
            handleAdded(id)
          }} />
        </div>
      )}

      <DocumentFilters value={filter} counts={counts} onChange={setFilter} />

      <div className="flex flex-wrap items-start gap-6">
        <div className="flex-[999_1_560px] min-w-0">
          <DocumentsTable
            documents={visible}
            selectedId={selected?.id}
            onSelect={setSelectedId}
            onDelete={setToDelete}
          />
        </div>
        <div className="flex-[1_1_300px]">
          <RenewalChecklist key={selected?.id} document={selected} />
        </div>
      </div>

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
