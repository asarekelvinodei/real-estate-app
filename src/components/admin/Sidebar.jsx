import { Link, useLocation } from "react-router-dom"
import {
  LayoutDashboard,
  Home,
  CalendarCheck,
  ChevronLeft,
} from "lucide-react"

export default function Sidebar({ collapsed, setCollapsed }) {
  const { pathname } = useLocation()

  const nav = [
    { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { label: "Properties", path: "/admin/properties", icon: Home },
    { label: "Bookings", path: "/admin/bookings", icon: CalendarCheck },
  ]

  return (
    <aside
      className={`hidden md:flex flex-col bg-white dark:bg-slate-900 border-r dark:border-slate-800 transition-all duration-300
      ${collapsed ? "w-20" : "w-72"}`}
    >
      {/* HEADER */}
      <div className="flex items-center justify-between p-6 border-b dark:border-slate-800">
        {!collapsed && (
          <h2 className="text-xl font-bold text-primary dark:text-white">
            Admin Panel
          </h2>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <ChevronLeft
            className={`transition ${
              collapsed ? "rotate-180" : ""
            }`}
            size={18}
          />
        </button>
      </div>

      {/* NAV */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {nav.map(item => {
          const active = pathname === item.path
          const Icon = item.icon

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition
              ${
                active
                  ? "bg-primary/10 text-primary dark:bg-primary/20"
                  : "text-gray-600 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <Icon size={18} />
              {!collapsed && item.label}
            </Link>
          )
        })}
      </nav>

      {/* FOOTER */}
      {!collapsed && (
        <div className="p-6 text-xs text-muted dark:text-gray-400 border-t dark:border-slate-800">
          © {new Date().getFullYear()}
        </div>
      )}
    </aside>
  )
}

