import { useEffect, useState } from 'react'
import { DataContext } from './dataContext'
import { useAuth } from './authContext'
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
  const { user } = useAuth()
  const userId = user?.id ?? null

  // Të dhënat ruhen bashkë me id-në e përdoruesit të cilit i përkasin
  const [data, setData] = useState({ userId: null, documents: [], bills: [] })
  const [error, setError] = useState('')

  // Sa herë kyçet një përdorues, i marrim VETËM dokumentet dhe faturat e tij
  useEffect(() => {
    if (!userId) return
    let cancelled = false

    Promise.all([api.get(`/documents?userId=${userId}`), api.get(`/bills?userId=${userId}`)])
      .then(([documentsFromServer, billsFromServer]) => {
        if (cancelled) return
        setError('')
        setData({
          userId,
          documents: documentsFromServer.map(normalizeDocument),
          bills: billsFromServer.map(normalizeBill),
        })
      })
      .catch(() => {
        if (cancelled) return
        setError('Serveri nuk po përgjigjet. A e ke ndez me "npm run server"?')
        setData({ userId, documents: [], bills: [] })
      })

    // Nëse përdoruesi ndërrohet para se me ardhë përgjigja, e injorojmë përgjigjen e vjetër
    return () => {
      cancelled = true
    }
  }, [userId])

  // Shfaqim të dhënat vetëm nëse i përkasin përdoruesit që është i kyçur tash
  const isCurrentUser = userId !== null && data.userId === userId
  const documents = isCurrentUser ? data.documents : []
  const bills = isCurrentUser ? data.bills : []
  const loading = userId !== null && !isCurrentUser

  const setDocuments = (update) => setData((prev) => ({ ...prev, documents: update(prev.documents) }))
  const setBills = (update) => setData((prev) => ({ ...prev, bills: update(prev.bills) }))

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
  function addDocument({ name, category, issueDate, expiryDate }) {
    return save(async () => {
      // userId: dokumenti i përket përdoruesit që e shtoi
      const created = await api.post('/documents', { userId, name, category: category ?? 'tjetër', issueDate, expiryDate, checklist: [] })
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
      const created = await api.post('/bills', { userId, name, amount, dueDay, startDate, paidMonths: [] })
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
