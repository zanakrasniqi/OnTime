import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/authContext'
import { useData } from '../../context/dataContext'
import { ACTION_COSTS, canAddDocument, nextHigherTier } from '../../utils/subscription'
import Modal from '../ui/Modal'
import AddDocumentForm from '../documents/AddDocumentForm'
import AddBillForm from '../bills/AddBillForm'
import LimitReachedDialog from '../subscription/LimitReachedDialog'

const types = [
  { key: 'document', label: 'Dokument' },
  { key: 'bill', label: 'Faturë' },
]

function AddNewModal({ onClose }) {
  const navigate = useNavigate()
  const { user, trackSpending } = useAuth()
  const { documents } = useData()
  const [type, setType] = useState('document')

  // Nëse përdoruesi e ka arritur kufirin për dokumente, shfaqet ftesa për upgrade në vend të formës
  const blockedByLimit = type === 'document' && !canAddDocument(user.tier, documents.length)

  // Pasi ruhet, llogarisim shpenzimin, mbyllim dritaren dhe e çojmë te faqja përkatëse
  async function handleAdded() {
    await trackSpending(type === 'document' ? ACTION_COSTS.addDocument : ACTION_COSTS.addBill)
    onClose()
    navigate(type === 'document' ? '/dokumentet' : '/faturat')
  }

  if (blockedByLimit) {
    return (
      <LimitReachedDialog
        currentTier={user.tier}
        suggestedTier={nextHigherTier(user.tier) ?? user.tier}
        onClose={onClose}
      />
    )
  }

  return (
    <Modal title="Shto të ri" onClose={onClose}>
      <div role="group" aria-label="Çka po shton?" className="inline-flex gap-1 rounded-md border border-gray-200 bg-gray-50 p-1">
        {types.map((option) => (
          <button
            key={option.key}
            type="button"
            aria-pressed={type === option.key}
            onClick={() => setType(option.key)}
            className={`px-4 py-2 rounded text-sm font-semibold cursor-pointer ${
              type === option.key ? 'bg-white text-brand shadow-sm' : 'text-gray-600 hover:text-ink'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="mt-5">
        {type === 'document' ? (
          <AddDocumentForm onAdded={handleAdded} />
        ) : (
          <AddBillForm onAdded={handleAdded} />
        )}
      </div>
    </Modal>
  )
}

export default AddNewModal
