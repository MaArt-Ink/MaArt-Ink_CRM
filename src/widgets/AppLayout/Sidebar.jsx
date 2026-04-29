// src/widgets/AppLayout/Sidebar.jsx
import { NavLink } from 'react-router-dom'

const navItems = [
  {
    group: 'Main',
    links: [
      { to: '/dashboard', label: 'Dashboard' },
      { to: '/customers', label: 'Customers' },
      { to: '/sales',     label: 'Sales' },
    ],
  },
  {
    group: 'Management',
    links: [
      { to: '/inventory', label: 'Inventory' },
      { to: '/finance',   label: 'Finance' },
    ],
  },
]

export default function Sidebar() {
  return (
    <aside className="w-56 h-screen bg-gray-100 border-r border-gray-200 flex flex-col shrink-0">

      {/* Logo */}
      <div className="px-4 py-5 border-b border-gray-200">
        <span className="text-sm font-semibold text-gray-800">
          Maartink CRM
        </span>
      </div>

      {/* Nav links */}
      <nav className="flex-1 py-3 overflow-y-auto">
        {navItems.map((group) => (
          <div key={group.group} className="mb-3">
            <p className="px-4 mb-1 text-l font-medium text-gray-400 uppercase tracking-wider">
              {group.group}
            </p>
            {group.links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center px-4 py-2 text-sm transition-colors ${
                    isActive
                      ? 'bg-white text-blue-600 font-medium border-l-2 border-blue-500'
                      : 'text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* User section */}
      <div className="px-4 py-3 border-t border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-xs font-medium text-blue-600">
            MC
          </div>
          <span className="text-xs text-gray-500">Maartink User</span>
        </div>
      </div>

    </aside>
  )
}