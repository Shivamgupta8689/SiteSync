import { Link, useLocation } from 'react-router-dom'
import { Home, FolderKanban, FileText, Users, Package, Receipt, User } from 'lucide-react'

export default function BottomNav({ user }) {
  const location = useLocation()
  
  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Home' },
    { path: '/projects', icon: FolderKanban, label: 'Projects' },
    { path: '/dpr', icon: FileText, label: 'DPR' },
    { path: '/attendance', icon: Users, label: 'Attendance' },
    { path: '/materials', icon: Package, label: 'Materials' },
    { path: '/invoices', icon: Receipt, label: 'Invoices' },
    { path: '/profile', icon: User, label: 'Profile' },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
      <div className="flex justify-around items-center h-16 px-1 overflow-x-auto">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path || 
                          (item.path === '/dashboard' && location.pathname === '/')
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center min-w-[60px] flex-1 h-full px-1 ${
                isActive ? 'text-primary-600' : 'text-gray-500'
              }`}
            >
              <Icon size={20} className={isActive ? 'text-primary-600' : 'text-gray-500'} />
              <span className="text-[10px] mt-0.5 font-medium leading-tight text-center">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

