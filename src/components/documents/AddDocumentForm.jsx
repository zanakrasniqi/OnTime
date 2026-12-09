import { useState } from 'react'
import { useData } from '../../context/dataContext'

function AddDocumentForm() {
  const { addDocument } = useData()
  const [name, setName] = useState('')
  const [expiryDate, setExpiryDate] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim() || !expiryDate) return
    addDocument({ name: name.trim(), expiryDate })
    setName('')
    setExpiryDate('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 bg-white border border-gray-200 rounded-lg p-6 flex flex-wrap items-end gap-4"
    >
      <div className="flex flex-col gap-1 flex-1 min-w-48">
        <label htmlFor="doc-name" className="text-sm font-medium">Emri i dokumentit</label>
        <input
          id="doc-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="p.sh. Pasaporta"
          className="border border-gray-300 rounded-md px-3 py-2.5"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="doc-date" className="text-sm font-medium">Skadon më</label>
        <input
          id="doc-date"
          type="date"
          value={expiryDate}
          onChange={(e) => setExpiryDate(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2.5"
        />
      </div>

      <button
        type="submit"
        className="bg-brand text-white font-semibold px-5 py-2.5 rounded-md hover:opacity-90 cursor-pointer"
      >
        + Shto dokument
      </button>
    </form>
  )
}

export default AddDocumentForm