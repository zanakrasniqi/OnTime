import { bills } from '../data/sampleData'

function Bills() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Faturat</h1>
      <p className="text-muted mt-1">Pagesat mujore, afatet dhe sa po shpenzon.</p>

      <ul className="mt-6 bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
        {bills.map((bill) => (
          <li key={bill.id} className="flex justify-between px-6 py-4">
            <span className="font-semibold">{bill.name}</span>
            <span>€{bill.amount.toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Bills