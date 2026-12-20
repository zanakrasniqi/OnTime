import { useId, useState } from 'react'
import { useData } from '../../context/dataContext'
import { todayString } from '../../utils/dateUtils'

function AddDocumentForm({ onAdded }) {
  const { addDocument } = useData()
  const id = useId()
  const [name, setName] = useState('')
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

    const newId = await addDocument({ name: name.trim(), issueDate, expiryDate })
    if (newId === null) return // gabimi shfaqet nga DataProvider

    setName('')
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
            onChange={(e) => setName(e.target.value)}
            placeholder="p.sh. Pasaporta"
            required
            className="border border-gray-300 rounded-md px-3 py-2.5"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={`${id}-issue`} className="text-sm font-medium">Lëshuar më</label>
          <input
            id={`${id}-issue`}
            type="date"
            value={issueDate}
            onChange={(e) => setIssueDate(e.target.value)}
            required
            className="border border-gray-300 rounded-md px-3 py-2.5"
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
            className="border border-gray-300 rounded-md px-3 py-2.5"
          />
        </div>

        <button
          type="submit"
          className="bg-brand text-white font-semibold px-5 py-2.5 rounded-md hover:opacity-90 cursor-pointer"
        >
          Ruaj dokumentin
        </button>
      </div>

      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    </form>
  )
}

export default AddDocumentForm
