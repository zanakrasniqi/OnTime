import { createContext, useContext } from 'react'

export const AuthContext = createContext(null)

// Hook që e përdorin komponentët për me ditë kush është i kyçur
export function useAuth() {
  return useContext(AuthContext)
}
