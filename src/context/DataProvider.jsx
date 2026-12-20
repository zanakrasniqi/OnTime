import { useEffect, useState } from 'react'
import { DataContext } from './dataContext'
import { api } from '../api/client'
import { monthKey } from '../utils/dateUtils'

// Siguri: nëse në db.json mungon ndonjë fushë, e plotësojmë
function normalizeBill(bill) {
  return Array.isArray(bill.paidMonths) ? bill : { ...bill, paidMonths: [] }
}

function normalizeDocument(doc) {
  return Array.isArray(doc.checklist) ? doc : { ...doc, checklist: [] }
}

function DataProvider({ children }) {
  const [documents, setDocuments] = useState([])
  const [bills, setBills] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Në hapjen e parë i marrim të dhënat nga json-server
  useEffect(() => {
    Promise.all([api.get('/documents'), api.get('/bills')])
      .then(([documentsFromServer, billsFromServer]) => {
        setDocuments(documentsFromServer.map(normalizeDocument))
        setBills(billsFromServer.map(normalizeBill))
      })
      .catch(() => setError('Serveri nuk po përgjigjet. A e ke ndez me "npm run server"?'))
      .finally(() => setLoading(false))
  }, [])

  // Çdo ndryshim: së pari te serveri, pastaj në ekran. Nëse dështon, shfaqet gabimi.
  async function save(action) {
    try {
      setError('')
      return await action()
    } catch {
      setError('Ndryshimi nuk u ruajt. Kontrollo që serveri (npm run server) është i ndezur.')
      return null
    }
  }

  // Zëvendëson një element në listë me versionin që e ktheu serveri
  const replaceIn = (list, updated) => list.map((item) => (item.id === updated.id ? updated : item))

  // ---- Dokumentet ----
  function addDocument({ name, issueDate, expiryDate }) {
    return save(async () => {
      const created = await api.post('/documents', { name, issueDate, expiryDate, checklist: [] })
      setDocuments((prev) => [...prev, created])
      return created.id
    })
  }

  function deleteDocument(id) {
    return save(async () => {
      await api.delete(`/documents/${id}`)
      setDocuments((prev) => prev.filter((doc) => doc.id !== id))
    })
  }

  // Checklist-a ruhet brenda dokumentit, prandaj e dërgojmë të gjithë listën e re me PATCH
  function updateChecklist(documentId, update) {
    const doc = documents.find((d) => d.id === documentId)
    if (!doc) return null
    return save(async () => {
      const updated = await api.patch(`/documents/${documentId}`, { checklist: update(doc.checklist) })
      setDocuments((prev) => replaceIn(prev, updated))
    })
  }

  function addChecklistItem(documentId, label) {
    return updateChecklist(documentId, (list) => [...list, { id: Date.now(), label, done: false }])
  }

  function toggleChecklistItem(documentId, itemId) {
    return updateChecklist(documentId, (list) =>
      list.map((item) => (item.id === itemId ? { ...item, done: !item.done } : item))
    )
  }

  function deleteChecklistItem(documentId, itemId) {
    return updateChecklist(documentId, (list) => list.filter((item) => item.id !== itemId))
  }

  // ---- Faturat ----
  function addBill({ name, amount, dueDay, startDate }) {
    return save(async () => {
      const created = await api.post('/bills', { name, amount, dueDay, startDate, paidMonths: [] })
      setBills((prev) => [...prev, created])
      return created.id
    })
  }

  function deleteBill(id) {
    return save(async () => {
      await api.delete(`/bills/${id}`)
      setBills((prev) => prev.filter((bill) => bill.id !== id))
    })
  }

  // E shënon faturën si të paguar (ose të papaguar) për një muaj, si parazgjedhje muajin aktual
  function toggleBillPaid(id, key = monthKey()) {
    const bill = bills.find((b) => b.id === id)
    if (!bill) return null
    const paidMonths = bill.paidMonths.includes(key)
      ? bill.paidMonths.filter((m) => m !== key)
      : [...bill.paidMonths, key]

    return save(async () => {
      const updated = await api.patch(`/bills/${id}`, { paidMonths })
      setBills((prev) => replaceIn(prev, updated))
    })
  }

  const value = {
    documents,
    bills,
    loading,
    error,
    addDocument,
    deleteDocument,
    addChecklistItem,
    toggleChecklistItem,
    deleteChecklistItem,
    addBill,
    deleteBill,
    toggleBillPaid,
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export default DataProvider
