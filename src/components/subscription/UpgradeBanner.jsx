import { Link } from 'react-router-dom'
import { Sparkles, X } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../../context/authContext'
import { TIERS, nextHigherTier } from '../../utils/subscription'

// Ofertë e shkurtër që del nën navbar për ata që nuk janë në Max
function UpgradeBanner() {
  const { user } = useAuth()
  const [dismissed, setDismissed] = useState(false)

  if (!user || dismissed) return null
  const higher = nextHigherTier(user.tier)
  if (!higher) return null

  const target = TIERS[higher]

  return (
    <div role="status" className="bg-brand-light border-b border-brand/20">
      <div className="max-w-6xl mx-auto px-8 py-3 flex flex-wrap items-center gap-3 text-sm text-brand">
        <Sparkles size={18} aria-hidden="true" className="shrink-0" />
        <div className="flex-1 min-w-48">
          <span className="font-semibold">Ofertë: </span>
          Kalo në {target.name} për ${target.monthlyPrice}/muaj dhe merre {target.description.toLowerCase()}.
        </div>
        <Link
          to="/oferta"
          className="px-3 py-1.5 rounded-md bg-brand text-white font-semibold hover:opacity-90"
        >
          Shiko ofertat
        </Link>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Mbyll ofertën"
          className="p-1.5 rounded-md hover:bg-white/40 cursor-pointer"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  )
}

export default UpgradeBanner
