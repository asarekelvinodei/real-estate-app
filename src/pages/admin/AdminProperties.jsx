import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import AdminLayout from "../../components/admin/AdminLayout.jsx"

export default function AdminProperties() {
  const [properties, setProperties] = useState([])
  const navigate = useNavigate()

  const load = () => {
    // <-- changed to relative URL (no http://localhost)
    fetch("/real-estate-api/properties/get.php", {
      credentials: "include",
    })
      .then(res => res.json())
      .then(setProperties)
      .catch(err => console.error(err))
  }

  useEffect(load, [])

  const deleteProperty = async (id) => {
    if (!confirm("Permanently delete this property? This cannot be undone.")) return

    const fd = new FormData()
    fd.append("id", id)

    // <-- relative URL here too
    await fetch(
      "/real-estate-api/properties/delete.php",
      {
        method: "POST",
        credentials: "include",
        body: fd,
      }
    )

    load()
  }

  return (
    <AdminLayout>
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6 mb-12">
        <h1 className="text-3xl font-semibold">All Properties</h1>

        <button
          onClick={() => navigate("/admin/properties/add")}
          className="bg-primary text-white px-6 py-3 rounded-2xl shadow hover:shadow-lg transition"
        >
          + Add Property
        </button>
      </div>

      {/* PROPERTIES LIST */}
      <div className="space-y-6">
        {properties.map(p => (
          <div
            key={p.id}
            className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

              {/* LEFT INFO */}
              <div className="space-y-3">
                {/* TITLE + TYPE */}
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-lg font-semibold text-primary">
                    {p.title}
                  </h3>

                  {p.type && (
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                      {p.type}
                    </span>
                  )}
                </div>

                {/* STATUS */}
                <span
                  className={`inline-block px-4 py-1 rounded-full text-sm font-medium
                    ${
                      p.status === "Available"
                        ? "bg-green-100 text-green-700"
                        : p.status === "Sold"
                        ? "bg-red-100 text-red-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                >
                  {p.status}
                </span>
              </div>

              {/* ACTIONS */}
              <div className="flex gap-6 items-center">
                <button
                  onClick={() =>
                    navigate(`/admin/properties/edit/${p.id}`)
                  }
                  className="text-blue-600 hover:underline"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteProperty(p.id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}

        {properties.length === 0 && (
          <div className="text-center text-muted py-24">
            No properties found.
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
