import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Modal from '../ui/Modal'
import AddDocumentForm from '../documents/AddDocumentForm'
import AddBillForm from '../bills/AddBillForm'

const types = [
  { key: 'document', label: 'Dokument' },
  { key: 'bill', label: 'Faturë' },
]

function AddNewModal({ onClose }) {
  const navigate = useNavigate()
  const [type, setType] = useState('document')

  // Pasi ruhet, mbyllet dhe të çon te faqja përkatëse
  function handleAdded() {
    onClose()
    navigate(type === 'document' ? '/dokumentet' : '/faturat')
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
