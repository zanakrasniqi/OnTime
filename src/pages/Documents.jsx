import { documents } from '../data/sampleData'

function Documents() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Dokumentet</h1>
      <p className="text-muted mt-1">Të gjitha dokumentet e tua dhe kur skadojnë.</p>

      <ul className="mt-6 bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
        {documents.map((doc) => (
          <li key={doc.id} className="flex justify-between px-6 py-4">
            <span className="font-semibold">{doc.name}</span>
            <span className="text-muted">{doc.expiryDate}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Documents