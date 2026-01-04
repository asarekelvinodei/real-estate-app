import { useNavigate } from "react-router-dom"
import { Moon, Sun, Menu } from "lucide-react"
import { useEffect, useState } from "react"

export default function Topbar({ onMenuClick }) {
  const navigate = useNavigate()
  // Controlled dark state
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark"
    } catch {
      return false
    }
  })

  // Apply class and update CSS variables so dark mode is readable
  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add("dark")
      // also set CSS variables used by index.css to ensure readable colors
      root.style.setProperty("--text-color", "#e6eef2")
      root.style.setProperty("--muted-color", "#9CA3AF")
      root.style.setProperty("--surface-color", "#0b1220")
      localStorage.setItem("theme", "dark")
    } else {
      root.classList.remove("dark")
      root.style.removeProperty("--text-color")
      root.style.removeProperty("--muted-color")
      root.style.removeProperty("--surface-color")
      localStorage.setItem("theme", "light")
    }
  }, [dark])

  const logout = async () => {
    await fetch("http://localhost/real-estate-api/auth/logout.php", {
      credentials: "include",
    })
    navigate("/admin/login")
  }

  return (
    <header className="h-20 bg-white dark:bg-slate-900 border-b dark:border-slate-800 flex items-center justify-between px-4 md:px-10">
      {/* LEFT */}
      <div className="flex items-center gap-4">
        {/* MOBILE MENU BUTTON */}
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

        <div>
          <p className="text-sm text-muted dark:text-gray-400">Welcome back</p>
          <h1 className="text-lg font-semibold text-primary dark:text-white">Admin Dashboard</h1>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-6">
        <button
          onClick={() => setDark(!dark)}
          className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Toggle dark"
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div className="h-6 w-px bg-gray-200 dark:bg-slate-700"></div>

        <button
          onClick={logout}
          className="text-sm px-4 py-2 rounded-xl border dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          Logout
        </button>
      </div>
    </header>
  )
}
