import { Link } from "react-router-dom"
import { X, LayoutDashboard, Home, CalendarCheck } from "lucide-react"

export default function MobileSidebar({ open, onClose }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>

      {/* DRAWER */}
      <aside className="absolute left-0 top-0 h-full w-72 bg-white dark:bg-slate-900 shadow-2xl p-6 flex flex-col">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-xl font-bold text-primary dark:text-white">Admin Panel</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
            <X size={20} />
          </button>
        </div>

        {/* NAV */}
        <nav className="space-y-4 text-sm font-medium">
          <Link to="/admin" onClick={onClose} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800">
            <LayoutDashboard size={18} /> Dashboard
          </Link>

          <Link to="/admin/properties" onClick={onClose} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800">
            <Home size={18} /> Properties
          </Link>

          <Link to="/admin/bookings" onClick={onClose} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800">
            <CalendarCheck size={18} /> Bookings
          </Link>
        </nav>

        {/* FOOTER */}
        <div className="mt-auto pt-8 text-xs text-muted dark:text-gray-400">© {new Date().getFullYear()}</div>
      </aside>
    </div>
  )
}
