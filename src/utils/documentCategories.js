import { CarFront, FileText, Fingerprint, Home, IdCard, Plane, Shield } from 'lucide-react'

// Kategoritë e dokumenteve sipas Prompt 08 të dizajneres
export const DOCUMENT_CATEGORIES = {
  pasaporta: { key: 'pasaporta', label: 'Pasaporta', icon: Plane },
  letërnjoftimi: { key: 'letërnjoftimi', label: 'Letërnjoftimi', icon: IdCard },
  patentë: { key: 'patentë', label: 'Patentë shoferi', icon: CarFront },
  regjistrim: { key: 'regjistrim', label: 'Regjistrimi i veturës', icon: CarFront },
  sigurim: { key: 'sigurim', label: 'Sigurimi i veturës', icon: Shield },
  shtëpi: { key: 'shtëpi', label: 'Dokument i shtëpisë', icon: Home },
  biometrik: { key: 'biometrik', label: 'Dokument biometrik', icon: Fingerprint },
  tjetër: { key: 'tjetër', label: 'Dokument tjetër', icon: FileText },
}

// Mundohet me gjetur automatikisht kategorinë nga emri
export function guessCategory(name) {
  const n = name.toLowerCase()
  if (n.includes('pasap')) return 'pasaporta'
  if (n.includes('letërn') || n.includes('identite')) return 'letërnjoftimi'
  if (n.includes('patent')) return 'patentë'
  if (n.includes('regjistr')) return 'regjistrim'
  if (n.includes('sigur')) return 'sigurim'
  if (n.includes('shtëpi') || n.includes('qira') || n.includes('kontrat')) return 'shtëpi'
  return 'tjetër'
}

// Template-et e sugjeruara për ripërtëritje (Prompt 12)
export const RENEWAL_TEMPLATES = {
  pasaporta: ['Letërnjoftimi', 'Pasaporta e vjetër', 'Fotografi biometrike', 'Fletëpagesa e taksës', 'Termini në zyrë'],
  letërnjoftimi: ['Pasaporta ose çertifikata e lindjes', 'Fotografi biometrike', 'Fletëpagesa', 'Termini në zyrë'],
  patentë: ['Letërnjoftimi', 'Vizita mjekësore', 'Fletëpagesa', 'Termini në AKP'],
  regjistrim: ['Libreza e veturës', 'Polisa e sigurimit', 'Kontrolli teknik', 'Fletëpagesa'],
  sigurim: ['Libreza e veturës', 'Polisa aktuale', 'Fletëpagesa'],
  shtëpi: ['Kontrata aktuale', 'Letërnjoftimi'],
  biometrik: ['Dokument identifikimi', 'Fotografi'],
  tjetër: [],
}
