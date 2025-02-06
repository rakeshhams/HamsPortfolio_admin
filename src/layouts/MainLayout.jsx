import { Navigate, Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Header } from '../components/layout/Header'
import { Sidebar } from '../components/layout/Sidebar'
import { useEffect, useState } from 'react'

export function MainLayout() {
  const { sidebarOpen } = useSelector(state => state.layout)
  const { isAuth } = useSelector(state => state.auth)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  if (!isAuth) {
    return <Navigate to="/login" replace />
  }

  const isCollapsed = isMobile || !sidebarOpen

  return (
    <div className="relative min-h-screen bg-[#F8F9FA]">
      <Sidebar />
      <div className={`transition-all ${isCollapsed ? 'ml-16' : 'ml-64'}`}>
        <Header />
        <main className="p-2 md:p-6 mt-[70px] min-h-screen">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
