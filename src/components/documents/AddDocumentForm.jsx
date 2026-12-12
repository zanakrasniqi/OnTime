import { useId, useState } from 'react'
import { useData } from '../../context/dataContext'

function AddDocumentForm({ onAdded }) {
  const { addDocument } = useData()
  const id = useId()
  const [name, setName] = useState('')
  const [expiryDate, setExpiryDate] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim() || !expiryDate) return
    const newId = addDocument({ name: name.trim(), expiryDate })
    setName('')
    setExpiryDate('')
    onAdded?.(newId)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-4">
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
    </form>
  )
}

export default AddDocumentForm
