import { Link } from 'react-router-dom'
import Modal from '../ui/Modal'
import { TIERS } from '../../utils/subscription'

// Del kur arrihet kufiri (p.sh. 5 dokumente te Free)
function LimitReachedDialog({ currentTier, suggestedTier, onClose }) {
  const current = TIERS[currentTier]
  const suggested = TIERS[suggestedTier]

  return (
    <Modal title="Ke arritur kufirin" onClose={onClose} size="sm">
      <p className="text-sm text-ink">
        Në nivelin <span className="font-semibold">{current.name}</span> mund të kesh deri {current.documentLimit}{' '}
        dokumente. Kalo te <span className="font-semibold">{suggested.name}</span> për
        {suggested.documentLimit === Infinity ? ' dokumente të pakufizuara' : ` deri ${suggested.documentLimit} dokumente`}.
      </p>
      <div className="mt-6 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2.5 rounded-md border border-gray-300 text-sm font-semibold text-ink hover:bg-gray-50 cursor-pointer"
        >
          Më vonë
        </button>
        <Link
          to="/oferta"
          onClick={onClose}
          className="px-4 py-2.5 rounded-md bg-brand text-white text-sm font-semibold hover:opacity-90"
        >
          Shiko ofertën
        </Link>
      </div>
    </Modal>
  )
}

export default LimitReachedDialog
