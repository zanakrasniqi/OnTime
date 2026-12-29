import { useId, useState } from 'react'
import { useData } from '../../context/dataContext'
import { DOCUMENT_CATEGORIES, guessCategory } from '../../utils/documentCategories'
import { todayString } from '../../utils/dateUtils'

function AddDocumentForm({ onAdded }) {
  const { addDocument } = useData()
  const id = useId()
  const [name, setName] = useState('')
  const [category, setCategory] = useState('tjetër')
  const [issueDate, setIssueDate] = useState(todayString)
  const [expiryDate, setExpiryDate] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim() || !issueDate || !expiryDate) return
    // Formati VVVV-MM-DD krahasohet saktë si tekst
    if (expiryDate <= issueDate) {
      setError('Data e skadimit duhet me qenë pas datës së lëshimit.')
      return
    }

    const newId = await addDocument({ name: name.trim(), category, issueDate, expiryDate })
    if (newId === null) return // gabimi shfaqet nga DataProvider

    setName('')
    setCategory('tjetër')
    setIssueDate(todayString())
    setExpiryDate('')
    setError('')
    onAdded?.(newId)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex flex-col gap-1 flex-1 min-w-48">
          <label htmlFor={`${id}-name`} className="text-sm font-medium">Emri i dokumentit</label>
          <input
            id={`${id}-name`}
            type="text"
            value={name}
            onChange={(e) => { setName(e.target.value); setCategory(guessCategory(e.target.value)) }}
            placeholder="p.sh. Pasaporta"
            required
            className="border border-border rounded-md px-3 py-2.5"
          />
        </div>

        <div className="flex flex-col gap-1 w-48">
          <label htmlFor={`${id}-category`} className="text-sm font-medium">Kategoria</label>
          <select
            id={`${id}-category`}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-border rounded-md px-3 py-2.5 bg-white"
          >
            {Object.values(DOCUMENT_CATEGORIES).map((c) => (
              <option key={c.key} value={c.key}>{c.label}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={`${id}-issue`} className="text-sm font-medium">Lëshuar më</label>
          <input
            id={`${id}-issue`}
            type="date"
            value={issueDate}
            onChange={(e) => setIssueDate(e.target.value)}
            required
            className="border border-border rounded-md px-3 py-2.5"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={`${id}-date`} className="text-sm font-medium">Skadon më</label>
          <input
            id={`${id}-date`}
            type="date"
            value={expiryDate}
            onChange={(e) => setExpiryDate(e.target.value)}
            required
            className="border border-border rounded-md px-3 py-2.5"
          />
        </div>

        <button
          type="submit"
          className="bg-brand text-white font-semibold px-5 py-2.5 rounded-md hover:opacity-90 cursor-pointer"
        >
          Ruaj dokumentin
        </button>
      </div>

      {error && <p role="alert" className="text-sm text-danger">{error}</p>}
    </form>
  )
}

export default AddDocumentForm
