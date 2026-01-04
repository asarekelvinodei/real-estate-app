import { useEffect, useState } from "react"
import AdminLayout from "../../components/admin/AdminLayout.jsx"

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalProperties: 0,
    availableProperties: 0,
    totalBookings: 0,
    bookedProperties: 0,
    archivedProperties: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("http://localhost/real-estate-api/properties/dashboard_stats.php", { credentials: "include" })
      .then(res => {
        if (!res.ok) throw new Error("Failed to load dashboard stats")
        return res.json()
      })
      .then(data => {
        // merge defensively
        setStats(prev => ({ ...prev, ...data }))
        setLoading(false)
      })
      .catch(err => {
        console.error("Dashboard error:", err)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <AdminLayout>
        <p className="text-muted">Loading dashboard…</p>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <h1 className="text-3xl font-semibold mb-12">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">
        <div className="relative bg-white border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-md transition overflow-hidden">
          <p className="text-sm text-muted">Total Properties</p>
          <h2 className="mt-4 text-4xl font-bold text-primary">{stats.totalProperties || 0}</h2>
        </div>

        <div className="relative bg-white border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-md transition overflow-hidden">
          <p className="text-sm text-muted">Available Properties</p>
          <h2 className="mt-4 text-4xl font-bold text-green-700">{stats.availableProperties || 0}</h2>
        </div>

        <div className="relative bg-white border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-md transition overflow-hidden">
          <p className="text-sm text-muted">Booked Properties</p>
          <h2 className="mt-4 text-4xl font-bold text-yellow-700">{stats.bookedProperties || 0}</h2>
        </div>

        <div className="relative bg-white border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-md transition overflow-hidden">
          <p className="text-sm text-muted">Total Bookings</p>
          <h2 className="mt-4 text-4xl font-bold text-purple-700">{stats.totalBookings || 0}</h2>
        </div>
      </div>

      {/* optional: archived count if provided */}
      <div className="mt-8">
        <div className="bg-white border rounded-2xl p-6 text-sm text-muted">
          Archived Properties: <strong className="text-ink">{stats.archivedProperties || 0}</strong>
        </div>
      </div>
    </AdminLayout>
  )
}
