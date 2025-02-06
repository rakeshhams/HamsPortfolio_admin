import { useDispatch, useSelector } from 'react-redux'
import { Menu } from 'lucide-react'
import { toggleSidebar } from '../../store/slices/layoutSlice'
import { logOut } from '../../store/slices/authSlice'
import { UserDropdown } from './UserDropdown'

export function Header() {
  const dispatch = useDispatch()
  const { user } = useSelector(state => state.auth)
  
  const { sidebarOpen } = useSelector(state => state.layout)
  
  return (
    <header
      className={`fixed z-40 top-0 right-0 h-16 shadow-sm border-b border-b-[#E5E9ED] bg-white px-6 flex items-center justify-between transition-all duration-300 ${
        sidebarOpen ? 'left-[240px]' : 'left-[64px]'
      }`}
    >
      <button
        onClick={() => dispatch(toggleSidebar())}
        className="p-2 hover:bg-gray-100 rounded-lg"
        aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
      >
        <Menu size={20} />
      </button>
      <UserDropdown user={user} onLogout={() => dispatch(logOut())} />
    </header>
  )
}
