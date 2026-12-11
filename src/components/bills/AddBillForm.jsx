import { useState } from 'react'
import { useData } from '../../context/dataContext'

function AddBillForm() {
  const { addBill } = useData()
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [dueDay, setDueDay] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const amountNumber = parseFloat(amount)
    const dayNumber = parseInt(dueDay, 10)

    if (!name.trim() || isNaN(amountNumber) || amountNumber <= 0) return
    if (isNaN(dayNumber) || dayNumber < 1 || dayNumber > 28) return

    addBill({ name: name.trim(), amount: amountNumber, dueDay: dayNumber })
    setName('')
    setAmount('')
    setDueDay('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 bg-white border border-gray-200 rounded-lg p-6 flex flex-wrap items-end gap-4"
    >
      <div className="flex flex-col gap-1 flex-1 min-w-48">
        <label htmlFor="bill-name" className="text-sm font-medium">Emri i faturës</label>
        <input
          id="bill-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="p.sh. Interneti"
          className="border border-gray-300 rounded-md px-3 py-2.5"
        />
      </div>

      <div className="flex flex-col gap-1 w-32">
        <label htmlFor="bill-amount" className="text-sm font-medium">Shuma (€)</label>
        <input
          id="bill-amount"
          type="number"
          step="0.01"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="19.99"
          className="border border-gray-300 rounded-md px-3 py-2.5"
        />
      </div>

      <div className="flex flex-col gap-1 w-32">
        <label htmlFor="bill-day" className="text-sm font-medium">Dita e pagesës</label>
        <input
          id="bill-day"
          type="number"
          min="1"
          max="28"
          value={dueDay}
          onChange={(e) => setDueDay(e.target.value)}
          placeholder="15"
          className="border border-gray-300 rounded-md px-3 py-2.5"
        />
      </div>

      <button
        type="submit"
        className="bg-brand text-white font-semibold px-5 py-2.5 rounded-md hover:opacity-90 cursor-pointer"
      >
        + Shto faturë
      </button>
    </form>
  )
}

export default AddBillForm