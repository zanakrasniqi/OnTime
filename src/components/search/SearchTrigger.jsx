import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import GlobalSearch from './GlobalSearch'

function SearchTrigger() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function handleKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label="Kërko"
        className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm text-muted border border-border hover:bg-page cursor-pointer"
      >
        <Search size={15} />
        <span>Kërko</span>
        <kbd className="hidden md:inline-block text-xs font-mono px-1.5 py-0.5 bg-page border border-border rounded">⌘K</kbd>
      </button>
      <GlobalSearch open={open} onClose={() => setOpen(false)} />
    </>
  )
}

export default SearchTrigger
