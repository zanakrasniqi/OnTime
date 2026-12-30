import { useState } from 'react'
import { Bell, Download, Eye, Lock, Shield, User } from 'lucide-react'
import { useAuth } from '../context/authContext'
import { useData } from '../context/dataContext'
import { TIERS } from '../utils/subscription'
import { formatDate } from '../utils/dateUtils'

// Settings sipas Prompt 17: Profili, Kujtesat, Pamja, Abonimi, Privatësia
const SECTIONS = [
  { key: 'profil', label: 'Profili', icon: User },
  { key: 'kujtesat', label: 'Kujtesat', icon: Bell },
  { key: 'pamja', label: 'Pamja', icon: Eye },
  { key: 'abonimi', label: 'Abonimi', icon: Shield },
  { key: 'privatesia', label: 'Privatësia', icon: Lock },
]

function Settings() {
  const { user } = useAuth()
  const { documents, bills } = useData()
  const [active, setActive] = useState('profil')
  const tier = TIERS[user.tier]

  function handleExport() {
    // Eksporti i të dhënave të përdoruesit (vetëm klienti)
    const data = { user: { name: user.name, email: user.email }, documents, bills }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `ontime-${user.email}-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">Cilësimet</h1>
        <p className="text-muted mt-1">Menaxho profilin, kujtesat dhe abonimin.</p>
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <nav className="flex md:flex-col gap-1 flex-[0_0_200px]" aria-label="Seksionet e cilësimeve">
          {SECTIONS.map((s) => {
            const Icon = s.icon
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => setActive(s.key)}
                aria-current={active === s.key ? 'page' : undefined}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-md text-sm font-medium text-left cursor-pointer ${
                  active === s.key ? 'bg-brand-light text-brand font-semibold' : 'text-ink-soft hover:bg-page'
                }`}
              >
                <Icon size={16} />
                {s.label}
              </button>
            )
          })}
        </nav>

        <section className="flex-[999_1_480px] min-w-0 bg-surface border border-border rounded-xl p-6">
          {active === 'profil' && (
            <>
              <h2 className="text-lg font-bold">Profili</h2>
              <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div><dt className="text-muted">Emri</dt><dd className="font-semibold mt-0.5">{user.name}</dd></div>
                <div><dt className="text-muted">Email</dt><dd className="font-semibold mt-0.5">{user.email}</dd></div>
                <div><dt className="text-muted">Regjistru më</dt><dd className="font-semibold mt-0.5">{user.createdAt ? formatDate(user.createdAt.slice(0, 10)) : '—'}</dd></div>
                <div><dt className="text-muted">Roli</dt><dd className="font-semibold mt-0.5">{user.role === 'admin' ? 'Admin' : 'Përdorues'}</dd></div>
              </dl>
              <p className="mt-5 text-xs text-muted">
                Nëse don me ndryshu emrin ose emailin, kjo do të kërkojë rregullim te backend-i. Aktualisht
                të dhënat vetëm shfaqen për transparencë.
              </p>
            </>
          )}

          {active === 'kujtesat' && (
            <>
              <h2 className="text-lg font-bold">Kujtesat</h2>
              <p className="mt-2 text-sm text-muted">
                OnTime të kujton <strong className="text-ink">1 ditë para afatit</strong> me shirit portokalli.
                Mund t'i aktivizosh edhe njoftimet e browser-it kur ke app-in hapur.
              </p>
              <p className="mt-4 text-xs text-muted">
                Në versionet e ardhshme do të jenë të personalizueshme (30, 14, 7, 3 ose 1 ditë para), siç
                e sugjeroi dizajnerja në Prompt 11.
              </p>
            </>
          )}

          {active === 'pamja' && (
            <>
              <h2 className="text-lg font-bold">Pamja</h2>
              <p className="mt-2 text-sm text-muted">
                OnTime përdor temën e ndritshme të dizajnuar nga ekipi, me paletën "Modern Editorial Utility".
                Dark mode do të vijë në një version të ardhshëm (Prompt 18).
              </p>
            </>
          )}

          {active === 'abonimi' && (
            <>
              <h2 className="text-lg font-bold">Abonimi</h2>
              <div className="mt-4 p-4 rounded-lg bg-brand-light flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-brand">Niveli yt</div>
                  <div className="text-xl font-bold mt-0.5">{tier.name}</div>
                  <div className="text-sm text-ink-soft mt-0.5">Shpenzuar këtë muaj: ${user.creditsUsed.toFixed(2)}</div>
                </div>
                <a href="/oferta" className="px-4 py-2.5 rounded-md bg-brand text-white text-sm font-semibold hover:opacity-90">
                  Menaxho abonimin
                </a>
              </div>
              <p className="mt-4 text-xs text-muted">
                Pagesa është simulim. Asnjë kartë s'tarifohet.
              </p>
            </>
          )}

          {active === 'privatesia' && (
            <>
              <h2 className="text-lg font-bold">Privatësia</h2>
              <p className="mt-2 text-sm text-muted">
                Të dhënat e tua ruhen te një server lokal (json-server) për zhvillim. Në prodhim do të
                migrojnë te një backend i vërtetë me Argon2 për fjalëkalime dhe autorizim serveri.
              </p>

              <button
                type="button"
                onClick={handleExport}
                className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-brand text-brand text-sm font-semibold hover:bg-brand-light cursor-pointer"
              >
                <Download size={16} />
                Eksporto të dhënat e mia (JSON)
              </button>

              <p className="mt-4 text-xs text-muted">
                Eksporti përfshin vetëm dokumentet dhe faturat e tua. Fjalëkalimi s'eksportohet (ruhet si hash).
              </p>
            </>
          )}
        </section>
      </div>
    </div>
  )
}

export default Settings
