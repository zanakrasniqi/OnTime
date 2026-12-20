// Adresa e json-server (nisët me: npm run server)
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001'

// Një funksion i vetëm për të gjitha kërkesat: e dërgon JSON-in dhe e kthen përgjigjen
async function request(path, { method = 'GET', body } = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!response.ok) {
    throw new Error(`Kërkesa ${method} ${path} dështoi (${response.status})`)
  }
  return response.json()
}

export const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: 'POST', body }),
  patch: (path, body) => request(path, { method: 'PATCH', body }),
  delete: (path) => request(path, { method: 'DELETE' }),
}
