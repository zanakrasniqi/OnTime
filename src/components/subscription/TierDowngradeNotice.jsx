import { Link } from 'react-router-dom'
import { AlertTriangle, X } from 'lucide-react'
import { TIERS } from '../../utils/subscription'

// Del një herë pas një downgrade automatik: "U ule nga Max në Pro sepse kalove $20"
function TierDowngradeNotice({ newTier, onClose }) {
  const tier = TIERS[newTier]
  return (
    <div role="alert" className="fixed inset-x-0 bottom-6 z-40 flex justify-center px-4">
      <div className="max-w-xl w-full bg-white border border-orange-300 rounded-lg shadow-lg p-5 flex gap-3">
        <AlertTriangle size={22} className="shrink-0 text-orange-700" aria-hidden="true" />
        <div className="flex-1">
          <div className="font-semibold">Niveli yt u ul në {tier.name}</div>
          <p className="mt-1 text-sm text-muted">
            Shpenzove më shumë se $20 këtë muaj, prandaj OnTime të kaloi automatikisht në nivel më të ulët (si Claude që të kalon prej Opus 5.5 në 4.7). Kthehu kurdo nga faqja e ofertave.
          </p>
          <Link to="/oferta" className="mt-3 inline-block text-sm font-semibold text-brand hover:underline">
            Shiko ofertat →
          </Link>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Mbyll"
          className="p-1.5 rounded-md text-gray-500 hover:bg-gray-100 cursor-pointer self-start"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  )
}

export default TierDowngradeNotice
