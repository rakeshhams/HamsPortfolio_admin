import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import * as Icons from 'lucide-react'
import { clsx } from 'clsx'

export function MenuItem({ item, collapsed }) {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const Icon = Icons[item.icon] || Icons.Circle

  // Check if any child route is active
  const isChildActive = item.child?.some(
    child => location.pathname === `/${child.childlink}`
  )

  // Special check for dashboard routes
  const isDashboardActive = item.link === 'dashboard' && 
    (location.pathname === '/' || location.pathname === '/dashboard')

  if (item.child) {
    return (
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={clsx(
            'w-full flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors',
            {
              'bg-primary-50 text-primary-600': isChildActive,
              'bg-gray-100': isOpen && !isChildActive
            }
          )}
        >
          <Icon size={20} />
          {!collapsed && (
            <>
              <span className="flex-1 text-left">{item.title}</span>
              <ChevronDown
                size={16}
                className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
              />
            </>
          )}
        </button>
        
        {isOpen && !collapsed && (
          <div className="pl-4 mt-1 space-y-1">
            {item.child.map((child, index) => (
              <NavLink
                key={index}
                to={child.childlink}
                className={({ isActive }) =>
                  clsx(
                    'flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors',
                    {
                      'bg-primary-50 text-primary-600': isActive
                    }
                  )
                }
              >
                <span>{child.childtitle}</span>
              </NavLink>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <NavLink
      to={item.link}
      className={({ isActive }) =>
        clsx(
          'flex font-semibold items-center gap-2 px-3 py-3 text-gray-600 hover:bg-[#175CD3] hover:text-white rounded-md transition-colors',
          {
            'bg-[#175CD3] text-white': isActive || isDashboardActive
          }
        )
      }
    >
      <Icon size={20} />
      {!collapsed && <span>{item.title}</span>}
    </NavLink>
  )
}