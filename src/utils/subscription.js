// Nivelet e abonimit, nga më i mirë te më i thjeshtë (si Opus 5.5 → Opus 4.7)
// Secili ka kufijt e vet, dhe çmim mujor (vetëm për vizualizim, s'ka pagesë të vërtetë)
export const TIERS = {
  max: {
    key: 'max',
    name: 'OnTime Max',
    description: 'Niveli më i lartë, pa kufi',
    documentLimit: Infinity,
    monthlyPrice: 25,
    color: 'brand',
    includes: ['Pa kufi dokumentesh', 'Pa kufi faturash', 'Kalendar + kujtesa', 'Prioritet për ndryshimet e reja'],
  },
  pro: {
    key: 'pro',
    name: 'OnTime Pro',
    description: 'Për përdorim të rregullt',
    documentLimit: 20,
    monthlyPrice: 10,
    color: 'brand',
    includes: ['Deri 20 dokumente', 'Pa kufi faturash', 'Kalendar + kujtesa'],
  },
  free: {
    key: 'free',
    name: 'OnTime Free',
    description: 'Ideal për të fillu',
    documentLimit: 5,
    monthlyPrice: 0,
    color: 'gray',
    includes: ['5 dokumente falas', 'Pa kufi faturash', 'Pa kujtesa në browser'],
  },
}

// Çmimi i çdo veprimi, në "dollarë" (kredite)
export const ACTION_COSTS = {
  addDocument: 2,
  addBill: 3,
}

// Nëse shpenzimet mujore kalojnë këtë prag, niveli ulet me një shkallë
export const AUTO_DOWNGRADE_THRESHOLD = 20

// Niveli i radhës më i ulët
export function nextLowerTier(tierKey) {
  if (tierKey === 'max') return 'pro'
  if (tierKey === 'pro') return 'free'
  return null
}

// Niveli i radhës më i lartë (për ofertë)
export function nextHigherTier(tierKey) {
  if (tierKey === 'free') return 'pro'
  if (tierKey === 'pro') return 'max'
  return null
}

// A ka vend për një dokument të ri në këtë nivel?
export function canAddDocument(tier, currentCount) {
  return currentCount < TIERS[tier].documentLimit
}
