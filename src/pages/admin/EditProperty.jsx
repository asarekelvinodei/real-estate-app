import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import AdminLayout from "../../components/admin/AdminLayout.jsx"

export default function EditProperty() {
  const { id } = useParams()
  const [property, setProperty] = useState(null)
  const [loading, setLoading] = useState(true)
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState({
    title: "",
    location: "",
    price: "",
    status: "Available",
  })

  useEffect(() => {
    fetch(`http://localhost/real-estate-api/properties/show.php?id=${id}`)
      .then(res => res.json())
      .then(data => {
        setProperty(data)
        setForm({
          title: data.title || "",
          location: data.location || "",
          price: data.price || "",
          status: data.status || "Available",
        })
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [id])

  const saveChanges = async () => {
    const proceed = window.confirm("You are about to make changes to this property. Continue?")
    if (!proceed) return

    const formData = new FormData()
    formData.append("id", id)
    formData.append("title", form.title)
    formData.append("location", form.location)
    formData.append("price", form.price)
    formData.append("status", form.status)

    const res = await fetch("http://localhost/real-estate-api/properties/update.php", {
      method: "POST",
      credentials: "include",
      body: formData,
    })

    if (res.ok) {
      setSuccess(true)
      // optionally refresh the property from server
      const updated = await (await fetch(`http://localhost/real-estate-api/properties/show.php?id=${id}`)).json()
      setProperty(updated)
    } else {
      alert("Update failed")
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <p className="text-muted">Loading property…</p>
      </AdminLayout>
    )
  }

  if (!property) {
    return (
      <AdminLayout>
        <p className="text-muted">Property not found.</p>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="mb-10">
        <h1 className="text-3xl font-semibold">Edit Property</h1>
        <p className="text-muted mt-2">Update property details and availability</p>
      </div>

      {success && (
        <div className="mb-8 bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-xl">
          ✅ Changes made successfully
        </div>
      )}

      <div className="max-w-4xl bg-white rounded-3xl shadow-sm border p-10 space-y-10">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm mb-2">Title</label>
            <input id="title" value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} className="w-full border rounded-xl px-4 py-3" />
          </div>

          <div>
            <label className="block text-sm mb-2">Location</label>
            <input id="location" value={form.location} onChange={(e) => setForm({...form, location: e.target.value})} className="w-full border rounded-xl px-4 py-3" />
          </div>

          <div>
            <label className="block text-sm mb-2">Price (GHS)</label>
            <input id="price" type="number" value={form.price} onChange={(e) => setForm({...form, price: e.target.value})} className="w-full border rounded-xl px-4 py-3" />
          </div>

          <div>
            <label className="block text-sm mb-2">Status</label>
            <select id="status" value={form.status} onChange={(e) => setForm({...form, status: e.target.value})} className="w-full border rounded-xl px-4 py-3">
              <option value="Available">Available</option>
              <option value="Sold">Sold</option>
              <option value="Unavailable">Unavailable</option>
            </select>
          </div>
        </div>

        <div className="pt-8 border-t flex justify-center">
          <button type="button" onClick={saveChanges} className="bg-primary text-white px-16 py-4 rounded-2xl font-medium hover:shadow-lg transition">Save Changes</button>
        </div>
      </div>
    </AdminLayout>
  )
}
