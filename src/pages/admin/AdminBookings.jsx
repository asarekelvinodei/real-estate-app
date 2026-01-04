import { useEffect, useState } from "react"
import AdminLayout from "../../components/admin/AdminLayout.jsx"

export default function AdminBookings() {
  const [bookings, setBookings] = useState([])

  const fetchBookings = () => {
    // relative URL so Vite proxy (or same-origin) works
    fetch("/real-estate-api/bookings/admin_list.php", { credentials: "include" })
      .then(res => {
        if (!res.ok) throw new Error("Failed to load bookings")
        return res.json()
      })
      .then(setBookings)
      .catch(err => {
        console.error("Bookings load error:", err)
        setBookings([]) // fallback
      })
  }

  useEffect(fetchBookings, [])

  // Approve only if the linked property is still available.
  const approveBooking = async (b) => {
    // try to determine property id from booking record
    const propertyId = b.property_id || b.property?.id || b.propertyId || b.pid

    if (propertyId) {
      try {
        const propRes = await fetch(`/real-estate-api/properties/show.php?id=${propertyId}`, { credentials: "include" })
        if (propRes.ok) {
          const prop = await propRes.json()
          if (prop.status !== "Available") {
            alert(`Cannot approve booking. Property is "${prop.status}".`)
            fetchBookings()
            return
          }
        } else {
          alert("Failed to verify property status. Approval blocked.")
          return
        }
      } catch (err) {
        console.error("Property check failed", err)
        alert("Unable to confirm property availability. Approval blocked.")
        return
      }
    } else {
      if (!confirm("Property ID not found in booking. Approve anyway?")) return
    }

    // proceed with approval call
    try {
      const res = await fetch("/real-estate-api/bookings/approve.php", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        credentials: "include",
        body: new URLSearchParams({ id: b.id }),
      })

      if (!res.ok) {
        throw new Error("Approval request failed")
      }

      const data = await res.json()
      if (data.success) {
        fetchBookings()
      } else {
        alert("Approval failed: " + (data.message || "Unknown error"))
      }
    } catch (err) {
      console.error("Approval error:", err)
      alert("Approval failed. See console for details.")
    }
  }

  return (
    <AdminLayout>
      <h1 className="text-3xl font-semibold mb-10">Bookings</h1>

      <div className="space-y-6">
        {bookings.map(b => (
          <div key={b.id} className="bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-md transition p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-primary">{b.property_title}</h3>
                <p className="text-sm text-muted">👤 {b.name}</p>
                <p className="text-sm text-muted">📧 {b.email}</p>
                <p className="text-sm text-muted">📞 {b.phone}</p>
                <p className="text-sm text-muted">📅 {b.appointment_date}</p>
              </div>

              <div className="flex flex-col items-start md:items-end gap-4">
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${b.status === "Approved" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                  {b.status}
                </span>

                {b.status === "Pending" && (
                  <button onClick={() => approveBooking(b)} className="bg-primary text-white px-6 py-3 rounded-2xl shadow hover:shadow-lg transition">
                    Approve Booking
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {bookings.length === 0 && <div className="text-center text-muted py-20">No bookings yet.</div>}
      </div>
    </AdminLayout>
  )
}
