import { createContext, useContext } from 'react'

export const DataContext = createContext(null)

// Hook që e përdorin faqet për me i marrë të dhënat
export function useData() {
  return useContext(DataContext)
}