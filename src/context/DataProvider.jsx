import { useEffect, useState } from 'react'
import { DataContext } from './dataContext'
import { documents as sampleDocuments, bills as sampleBills } from '../data/sampleData'

// Lexon nga localStorage; nëse s'ka asgjë, përdor të dhënat shembull
function load(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

function DataProvider({ children }) {
  const [documents, setDocuments] = useState(() => load('ontime-documents', sampleDocuments))
  const [bills, setBills] = useState(() => load('ontime-bills', sampleBills))

  // Sa herë ndryshojnë të dhënat, ruhen automatikisht
  useEffect(() => {
    localStorage.setItem('ontime-documents', JSON.stringify(documents))
  }, [documents])

  useEffect(() => {
    localStorage.setItem('ontime-bills', JSON.stringify(bills))
  }, [bills])

  // ---- Dokumentet ----
  function addDocument({ name, expiryDate }) {
    setDocuments((prev) => [...prev, { id: Date.now(), name, expiryDate, checklist: [] }])
  }

  function deleteDocument(id) {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id))
  }

  function toggleChecklistItem(documentId, itemId) {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id !== documentId
          ? doc
          : {
              ...doc,
              checklist: doc.checklist.map((item) =>
                item.id === itemId ? { ...item, done: !item.done } : item
              ),
            }
      )
    )
  }

  // ---- Faturat ----
  function addBill({ name, amount, dueDay }) {
    setBills((prev) => [...prev, { id: Date.now(), name, amount, dueDay, paid: false }])
  }

  function deleteBill(id) {
    setBills((prev) => prev.filter((bill) => bill.id !== id))
  }

  function toggleBillPaid(id) {
    setBills((prev) =>
      prev.map((bill) => (bill.id === id ? { ...bill, paid: !bill.paid } : bill))
    )
  }

  const value = {
    documents,
    bills,
    addDocument,
    deleteDocument,
    toggleChecklistItem,
    addBill,
    deleteBill,
    toggleBillPaid,
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export default DataProvider