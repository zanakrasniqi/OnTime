import { useState } from 'react'
import Modal from './Modal'

const confirmStyles = {
  danger: 'bg-red-700 text-white hover:bg-red-800',
  primary: 'bg-brand text-white hover:opacity-90',
}

// Dritare "A je i sigurt?" me dy butona: Anulo dhe konfirmimi
function ConfirmDialog({ title, message, confirmLabel, tone = 'danger', onConfirm, onClose }) {
  const [busy, setBusy] = useState(false)

  async function handleConfirm() {
    setBusy(true)
    await onConfirm()
    setBusy(false)
    onClose()
  }

  return (
    <Modal title={title} onClose={onClose} size="sm">
      <p className="text-sm text-ink">{message}</p>

      <div className="mt-6 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2.5 rounded-md border border-gray-300 text-sm font-semibold text-ink hover:bg-gray-50 cursor-pointer"
        >
          Anulo
        </button>
        <button
          type="button"
          onClick={handleConfirm}
          disabled={busy}
          className={`px-4 py-2.5 rounded-md text-sm font-semibold disabled:opacity-60 cursor-pointer ${confirmStyles[tone]}`}
        >
          {busy ? 'Duke u kry…' : confirmLabel}
        </button>
      </div>
    </Modal>
  )
}

export default ConfirmDialog
