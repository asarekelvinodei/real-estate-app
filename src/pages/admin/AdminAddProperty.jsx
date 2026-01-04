import { useState } from "react"
import { useNavigate } from "react-router-dom"
import AdminLayout from "../../components/admin/AdminLayout.jsx"

export default function AdminAddProperty() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: "",
    location: "",
    price: "",
    bedrooms: "",
    bathrooms: "",
    size: "",
    type: "",
    description: "",
    status: "Available",
    features: "",
    amenities: "",
  })

  const [images, setImages] = useState([])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const data = new FormData()

    Object.entries(form).forEach(([k, v]) => data.append(k, v))

    data.append(
      "features",
      JSON.stringify(form.features.split(",").map(f => f.trim()))
    )
    data.append(
      "amenities",
      JSON.stringify(form.amenities.split(",").map(a => a.trim()))
    )

    for (let i = 0; i < images.length; i++) {
      data.append("images[]", images[i])
    }

    await fetch("http://localhost/real-estate-api/properties/create.php", {
      method: "POST",
      credentials: "include",
      body: data,
    })

    navigate("/admin/properties")
  }

  return (
    <AdminLayout>
      <h1 className="text-3xl font-semibold mb-8">Add Property</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-3xl shadow-sm border max-w-5xl"
      >
        <div className="grid md:grid-cols-2 gap-6">

          <input name="title" placeholder="Title" className="border p-3 rounded-xl" onChange={handleChange} required />
          <input name="location" placeholder="Location" className="border p-3 rounded-xl" onChange={handleChange} required />
          <input name="price" type="number" placeholder="Price (GHS)" className="border p-3 rounded-xl" onChange={handleChange} required />

          <input name="bedrooms" type="number" placeholder="Bedrooms" className="border p-3 rounded-xl" onChange={handleChange} />
          <input name="bathrooms" type="number" placeholder="Bathrooms" className="border p-3 rounded-xl" onChange={handleChange} />
          <input name="size" placeholder="Size (e.g. 1200 sqft)" className="border p-3 rounded-xl" onChange={handleChange} />

          <select name="type" className="border p-3 rounded-xl" onChange={handleChange} required>
            <option value="">Select Property Type</option>
            <option>House</option>
            <option>Apartment</option>
            <option>Duplex</option>
            <option>Townhouse</option>
            <option>Commercial</option>
            <option>Land</option>
          </select>

          <select name="status" className="border p-3 rounded-xl" onChange={handleChange}>
            <option>Available</option>
            <option>Sold</option>
            <option>Unavailable</option>
          </select>

          <input
            type="file"
            multiple
            accept="image/*"
            className="border p-3 rounded-xl md:col-span-2"
            onChange={(e) => setImages(e.target.files)}
            required
          />

          <input name="features" placeholder="Features (comma separated)" className="border p-3 rounded-xl md:col-span-2" onChange={handleChange} />
          <input name="amenities" placeholder="Amenities (comma separated)" className="border p-3 rounded-xl md:col-span-2" onChange={handleChange} />

          <textarea name="description" placeholder="Full Description" rows="5" className="border p-3 rounded-xl md:col-span-2" onChange={handleChange} />

        </div>

        <button className="mt-8 bg-primary text-white px-10 py-4 rounded-xl shadow">
          Save Property
        </button>
      </form>
    </AdminLayout>
  )
}
