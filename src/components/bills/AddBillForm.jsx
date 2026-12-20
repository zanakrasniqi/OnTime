import { useId, useState } from 'react'
import { useData } from '../../context/dataContext'
import { todayString } from '../../utils/dateUtils'

function AddBillForm({ onAdded }) {
  const { addBill } = useData()
  const id = useId()
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [dueDay, setDueDay] = useState('')
  const [startDate, setStartDate] = useState(todayString)

  async function handleSubmit(e) {
    e.preventDefault()
    const amountNumber = parseFloat(amount)
    const dayNumber = parseInt(dueDay, 10)

    if (!name.trim() || isNaN(amountNumber) || amountNumber <= 0) return
    // Deri në 28, sepse shkurti ka vetëm 28 ditë
    if (isNaN(dayNumber) || dayNumber < 1 || dayNumber > 28) return
    if (!startDate) return

    const newId = await addBill({ name: name.trim(), amount: amountNumber, dueDay: dayNumber, startDate })
    if (newId === null) return // gabimi shfaqet nga DataProvider

    setName('')
    setAmount('')
    setDueDay('')
    setStartDate(todayString())
    onAdded?.(newId)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-4">
      <div className="flex flex-col gap-1 flex-1 min-w-48">
        <label htmlFor={`${id}-name`} className="text-sm font-medium">Emri i faturës</label>
        <input
          id={`${id}-name`}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="p.sh. Interneti"
          required
          className="border border-gray-300 rounded-md px-3 py-2.5"
        />
      </div>

      <div className="flex flex-col gap-1 w-32">
        <label htmlFor={`${id}-amount`} className="text-sm font-medium">Shuma (€)</label>
        <input
          id={`${id}-amount`}
          type="number"
          step="0.01"
          min="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="19.99"
          required
          className="border border-gray-300 rounded-md px-3 py-2.5"
        />
      </div>

      <div className="flex flex-col gap-1 w-32">
        <label htmlFor={`${id}-day`} className="text-sm font-medium">Dita e pagesës</label>
        <input
          id={`${id}-day`}
          type="number"
          min="1"
          max="28"
          value={dueDay}
          onChange={(e) => setDueDay(e.target.value)}
          placeholder="15"
          required
          className="border border-gray-300 rounded-md px-3 py-2.5"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor={`${id}-start`} className="text-sm font-medium">Fillon më</label>
        <input
          id={`${id}-start`}
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          required
          className="border border-gray-300 rounded-md px-3 py-2.5"
        />
      </div>

      <button
        type="submit"
        className="bg-brand text-white font-semibold px-5 py-2.5 rounded-md hover:opacity-90 cursor-pointer"
      >
        Ruaj faturën
      </button>
    </form>
  )
}

export default AddBillForm
