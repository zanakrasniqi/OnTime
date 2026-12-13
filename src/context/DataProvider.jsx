import { useEffect, useState } from 'react'
import { DataContext } from './dataContext'
import { documents as sampleDocuments, bills as sampleBills } from '../data/sampleData'
import { monthKey } from '../utils/dateUtils'

// Lexon nga localStorage; nëse s'ka asgjë, përdor të dhënat shembull
function load(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

// Të dhënat e vjetra (me `paid: true/false`) i kthejmë në formatin e ri me `paidMonths`
function normalizeBill(bill) {
  if (Array.isArray(bill.paidMonths)) return bill
  const { paid, ...rest } = bill
  return { ...rest, paidMonths: paid ? [monthKey()] : [] }
}

function normalizeDocument(doc) {
  return Array.isArray(doc.checklist) ? doc : { ...doc, checklist: [] }
}

function DataProvider({ children }) {
  const [documents, setDocuments] = useState(() =>
    load('ontime-documents', sampleDocuments).map(normalizeDocument)
  )
  const [bills, setBills] = useState(() => load('ontime-bills', sampleBills).map(normalizeBill))

  // Sa herë ndryshojnë të dhënat, ruhen automatikisht
  useEffect(() => {
    localStorage.setItem('ontime-documents', JSON.stringify(documents))
  }, [documents])

  useEffect(() => {
    localStorage.setItem('ontime-bills', JSON.stringify(bills))
  }, [bills])

  // ---- Dokumentet ----
  function addDocument({ name, issueDate, expiryDate }) {
    const id = Date.now()
    setDocuments((prev) => [...prev, { id, name, issueDate, expiryDate, checklist: [] }])
    return id
  }

  function deleteDocument(id) {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id))
  }

  // Ndryshon vetëm checklist-ën e një dokumenti
  function updateChecklist(documentId, update) {
    setDocuments((prev) =>
      prev.map((doc) => (doc.id === documentId ? { ...doc, checklist: update(doc.checklist) } : doc))
    )
  }

  function addChecklistItem(documentId, label) {
    updateChecklist(documentId, (list) => [...list, { id: Date.now(), label, done: false }])
  }

  function toggleChecklistItem(documentId, itemId) {
    updateChecklist(documentId, (list) =>
      list.map((item) => (item.id === itemId ? { ...item, done: !item.done } : item))
    )
  }

  function deleteChecklistItem(documentId, itemId) {
    updateChecklist(documentId, (list) => list.filter((item) => item.id !== itemId))
  }

  // ---- Faturat ----
  function addBill({ name, amount, dueDay, startDate }) {
    const id = Date.now()
    setBills((prev) => [...prev, { id, name, amount, dueDay, startDate, paidMonths: [] }])
    return id
  }

  function deleteBill(id) {
    setBills((prev) => prev.filter((bill) => bill.id !== id))
  }

  // E shënon faturën si të paguar (ose të papaguar) për një muaj, si parazgjedhje muajin aktual
  function toggleBillPaid(id, key = monthKey()) {
    setBills((prev) =>
      prev.map((bill) => {
        if (bill.id !== id) return bill
        const paidMonths = bill.paidMonths.includes(key)
          ? bill.paidMonths.filter((month) => month !== key)
          : [...bill.paidMonths, key]
        return { ...bill, paidMonths }
      })
    )
  }

  const value = {
    documents,
    bills,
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
