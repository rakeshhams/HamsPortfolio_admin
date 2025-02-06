import { useSelector, useDispatch } from 'react-redux'
import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { menuItems } from '../../data/menuItems'
import { Logo } from '../ui/Logo'
import { MenuItem } from './MenuItem'
import { toggleSidebar, setSidebarOpen } from '../../store/slices/layoutSlice'

export function Sidebar() {
  const dispatch = useDispatch()
  const { sidebarOpen } = useSelector(state => state.layout)
  const { user } = useSelector(state => state.auth) // Get the user info from the Redux state
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  useEffect(() => {
    const handleResize = () => {
      const newIsMobile = window.innerWidth < 768
      setIsMobile(newIsMobile)
      if (newIsMobile) {
        dispatch(setSidebarOpen(false))
      }
    }

    // Set initial mobile state to collapsed
    if (isMobile) {
      dispatch(setSidebarOpen(false))
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [dispatch, isMobile])

  // Filter menuItems based on the user role
  const filteredMenuItems = menuItems.filter(item => {
    if (user?.user_role === 'mentor') {
      // Hide specific menu items for mentor role
      return !['teacher-list', 'mentor-list', 'admin-list'].includes(item.link)
    }
    return true
  })

  return (
    <>
      {/* Overlay for mobile when sidebar is open */}
      {isMobile && sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => dispatch(toggleSidebar())}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed top-0 left-0 h-screen bg-white shadow-lg transition-all duration-300 z-50
          ${isMobile ? (sidebarOpen ? 'w-64 translate-x-0' : 'w-16 translate-x-0') : (sidebarOpen ? 'w-64' : 'w-16')}`}
      >
        <div className="h-16 border-b flex items-center justify-center gap-4 px-4">
          <Logo collapsed={!sidebarOpen} />
          {isMobile && sidebarOpen && (
            <button
              onClick={() => dispatch(toggleSidebar())}
              className="p-2 hover:bg-gray-100 rounded-lg"
              aria-label="Close sidebar"
            >
              <X size={20} />
            </button>
          )}
        </div>

        <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-4rem)]">
          {filteredMenuItems.map((item, index) => (
            <MenuItem 
              key={index} 
              item={item} 
              collapsed={!sidebarOpen}
            />
          ))}
        </nav>
      </aside>
    </>
  )
}
