import { useState } from 'react'
import { Check, Sparkles } from 'lucide-react'
import { useAuth } from '../context/authContext'
import { TIERS, AUTO_DOWNGRADE_THRESHOLD } from '../utils/subscription'

const order = ['free', 'pro', 'max']

// Faqja me ofertat: përdoruesi e sheh ku është dhe mundet me kalu në nivel tjetër
function Subscription() {
  const { user, changeTier } = useAuth()
  const [busy, setBusy] = useState(null)
  const [message, setMessage] = useState('')

  async function handleChange(tierKey) {
    setBusy(tierKey)
    const result = await changeTier(tierKey)
    setBusy(null)
    if (result.ok) {
      setMessage(`U bëre ${TIERS[tierKey].name}! Shpenzimet e muajit u rinisën nga 0.`)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <div className="size-11 grid place-items-center rounded-md bg-brand-light text-brand">
          <Sparkles size={22} aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Oferta dhe niveli yt</h1>
          <p className="text-muted mt-1">
            Niveli yt tani: <span className="font-semibold text-ink">{TIERS[user.tier].name}</span>.
            Shpenzuar këtë muaj: <span className="font-semibold text-ink">${user.creditsUsed.toFixed(2)}</span>.
            Nëse kalon ${AUTO_DOWNGRADE_THRESHOLD}, niveli ulet automatikisht me një shkallë.
          </p>
        </div>
      </div>

      {message && (
        <p role="status" className="rounded-md bg-brand-light px-4 py-3 text-sm text-brand">{message}</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {order.map((key) => {
          const tier = TIERS[key]
          const isCurrent = user.tier === key
          return (
            <div
              key={key}
              className={`bg-white border rounded-lg p-6 flex flex-col ${
                isCurrent ? 'border-brand shadow-sm' : 'border-gray-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">{tier.name}</h2>
                {isCurrent && (
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-light text-brand">
                    Aktual
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-muted">{tier.description}</p>

              <div className="mt-4">
                <span className="text-3xl font-bold">${tier.monthlyPrice}</span>
                <span className="text-sm text-muted">/muaj</span>
              </div>

              <ul className="mt-5 flex flex-col gap-2.5 text-sm">
                {tier.includes.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <Check size={16} className="mt-0.5 text-green-700 shrink-0" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => handleChange(key)}
                disabled={isCurrent || busy !== null}
                className={`mt-6 px-4 py-2.5 rounded-md text-sm font-semibold cursor-pointer disabled:opacity-60 ${
                  isCurrent
                    ? 'bg-gray-100 text-gray-500'
                    : 'bg-brand text-white hover:opacity-90'
                }`}
              >
                {isCurrent ? 'Je këtu' : busy === key ? 'Duke u kry…' : `Kalo te ${tier.name}`}
              </button>
            </div>
          )
        })}
      </div>

      <p className="text-xs text-muted">
        Pagesa është simulim: nuk tarifohet asgjë. Qëllimi është me tregu si funksionon ndryshimi i nivelit.
      </p>
    </div>
  )
}

export default Subscription
