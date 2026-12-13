import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Plus } from 'lucide-react'
import AddNewModal from './AddNewModal'

// Faqet ku butoni nuk ka kuptim
const hiddenOn = ['/kycu', '/regjistrohu']

// Butoni lundrues poshtë djathtas, i dukshëm në çdo faqe
function AddNewButton() {
  const { pathname } = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  if (hiddenOn.includes(pathname)) return null

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3.5 text-sm font-semibold text-white shadow-lg hover:opacity-90 cursor-pointer"
      >
        <Plus size={18} />
        Shto të ri
      </button>

      {isOpen && <AddNewModal onClose={() => setIsOpen(false)} />}
    </>
  )
}

export default AddNewButton
