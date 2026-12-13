import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Plus } from 'lucide-react'
import AddNewModal from './AddNewModal'
import { useAuth } from '../../context/authContext'

// Faqet ku butoni nuk ka kuptim
const hiddenOn = ['/kycu', '/regjistrohu']

// Butoni lundrues poshtë djathtas, i dukshëm në çdo faqe
function AddNewButton() {
  const { pathname } = useLocation()
  const [isOpen, setIsOpen] = useState(false)
  const { requireAuth } = useAuth()

  if (hiddenOn.includes(pathname)) return null

  return (
    <>
      <button
        type="button"
        onClick={() => requireAuth(() => setIsOpen(true))}
        className="fixed bottom-12 right-8 z-40 inline-flex items-center gap-2.5 rounded-full bg-brand px-7 py-4 text-base font-semibold text-white shadow-lg hover:opacity-90 cursor-pointer"
      >
        <Plus size={22} />
        Shto të ri
      </button>

      {isOpen && <AddNewModal onClose={() => setIsOpen(false)} />}
    </>
  )
}

export default AddNewButton
