import { useEffect, useState } from 'react'
import { ShieldCheck, Users } from 'lucide-react'
import { api } from '../api/client'
import { TIERS } from '../utils/subscription'
import { formatDate } from '../utils/dateUtils'
import StatCard from '../components/ui/StatCard'

const tierBadgeStyles = {
  max: 'bg-brand-light text-brand',
  pro: 'bg-blue-50 text-blue-800',
  free: 'bg-gray-100 text-gray-700',
}

const roleBadgeStyles = {
  admin: 'bg-orange-50 text-orange-800',
  user: 'bg-gray-100 text-gray-600',
}

// Faqja e super admin-it: lista e të gjithë përdoruesve dhe përmbledhje e abonimeve
function Admin() {
  const [users, setUsers] = useState([])
  const [documents, setDocuments] = useState([])
  const [bills, setBills] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([api.get('/users'), api.get('/documents'), api.get('/bills')])
      .then(([u, d, b]) => {
        setUsers(u)
        setDocuments(d)
        setBills(b)
      })
      .catch(() => setError('Serveri nuk po përgjigjet.'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-muted">Duke i ngarku përdoruesit…</p>
  if (error) return <p className="text-red-700">{error}</p>

  const totalUsers = users.length
  const payingUsers = users.filter((u) => (u.tier ?? 'max') !== 'free').length
  const sorted = [...users].sort((a, b) => (b.createdAt ?? '').localeCompare(a.createdAt ?? ''))

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <div className="size-11 grid place-items-center rounded-md bg-orange-50 text-orange-800">
          <ShieldCheck size={22} aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Paneli i adminit</h1>
          <p className="text-muted mt-1">Shiko kush është regjistru, çfarë niveli ka dhe sa po përdorin app-in.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Përdorues gjithsej" value={totalUsers} />
        <StatCard label="Në nivel të paguar (Pro ose Max)" value={payingUsers} tone="success" />
        <StatCard label="Dokumente dhe fatura" value={documents.length + bills.length} />
      </div>

      <section className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="flex items-center gap-2 p-5 border-b border-gray-200">
          <Users size={18} aria-hidden="true" className="text-muted" />
          <h2 className="text-lg font-semibold">Përdoruesit</h2>
        </div>

        {totalUsers === 0 ? (
          <p className="p-6 text-sm text-muted">Ende nuk është regjistru askush.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-sm">
              <thead className="bg-gray-50 text-xs font-semibold text-muted">
                <tr>
                  <th className="text-left px-5 py-3">Emri</th>
                  <th className="text-left px-5 py-3">Email</th>
                  <th className="text-left px-5 py-3">Regjistru më</th>
                  <th className="text-left px-5 py-3">Roli</th>
                  <th className="text-left px-5 py-3">Niveli</th>
                  <th className="text-left px-5 py-3">Shpenzuar</th>
                  <th className="text-left px-5 py-3">Dokumente / Fatura</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((u) => {
                  const tier = TIERS[u.tier ?? 'max']
                  const role = u.role ?? 'user'
                  const docCount = documents.filter((d) => d.userId === u.id).length
                  const billCount = bills.filter((b) => b.userId === u.id).length
                  return (
                    <tr key={u.id} className="border-t border-gray-100">
                      <td className="px-5 py-3 font-semibold">{u.name}</td>
                      <td className="px-5 py-3 text-muted">{u.email}</td>
                      <td className="px-5 py-3 text-muted">
                        {u.createdAt ? formatDate(u.createdAt.slice(0, 10)) : '—'}
                      </td>
                      <td className="px-5 py-3">
                        <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${roleBadgeStyles[role]}`}>
                          {role === 'admin' ? 'Admin' : 'Përdorues'}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${tierBadgeStyles[tier.key]}`}>
                          {tier.name}
                        </span>
                      </td>
                      <td className="px-5 py-3">${(u.creditsUsed ?? 0).toFixed(2)}</td>
                      <td className="px-5 py-3 text-muted">{docCount} / {billCount}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}

export default Admin
