import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import AddDocumentForm from '../documents/AddDocumentForm'
import AddBillForm from '../bills/AddBillForm'

const types = [
  { key: 'document', label: 'Dokument' },
  { key: 'bill', label: 'Faturë' },
]

function AddNewModal({ onClose }) {
  const navigate = useNavigate()
  const [type, setType] = useState('document')

  // Mbyllet me tastin Esc
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  // Pasi ruhet, mbyllet dhe të çon te faqja përkatëse
  function handleAdded() {
    onClose()
    navigate(type === 'document' ? '/dokumentet' : '/faturat')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 pt-24" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-new-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-white rounded-lg shadow-xl p-6"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id="add-new-title" className="text-xl font-bold">Shto të ri</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Mbyll"
            className="p-2 rounded-md text-gray-500 hover:bg-gray-100 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <div role="group" aria-label="Çka po shton?" className="mt-4 inline-flex gap-1 rounded-md border border-gray-200 bg-gray-50 p-1">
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
      </div>
    </div>
  )
}

export default AddNewModal
