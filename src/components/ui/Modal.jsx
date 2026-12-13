import { useEffect, useId } from 'react'
import { X } from 'lucide-react'

const widths = {
  sm: 'max-w-md',
  md: 'max-w-2xl',
}

// Dritare e përbashkët: sfondi i errët, titulli, butoni X dhe mbyllja me Esc
function Modal({ title, onClose, size = 'md', children }) {
  const titleId = useId()

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 pt-24" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        className={`w-full ${widths[size]} bg-white rounded-lg shadow-xl p-6`}
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id={titleId} className="text-xl font-bold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Mbyll"
            className="p-2 rounded-md text-gray-500 hover:bg-gray-100 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  )
}

export default Modal
