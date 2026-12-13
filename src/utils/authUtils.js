// Kujdes: ky është login vetëm në browser, për demonstrim.
// Në një app të vërtetë, fjalëkalimet kontrollohen në server (p.sh. Firebase Auth).

// "Kripë" e rastësishme, që dy fjalëkalime të njëjta mos me pasë të njëjtin hash
export function createSalt() {
  return crypto.randomUUID()
}

// "Zana@Email.com " → "zana@email.com"
export function normalizeEmail(email) {
  return email.trim().toLowerCase()
}

// Fjalëkalimi nuk ruhet kurrë si tekst: ruajmë vetëm hash-in SHA-256 të (kripë + fjalëkalim)
export async function hashPassword(password, salt) {
  const bytes = new TextEncoder().encode(salt + password)
  const hash = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(hash))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}
