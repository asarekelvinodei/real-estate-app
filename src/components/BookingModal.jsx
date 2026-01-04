// src/components/BookingModal.jsx
import { createPortal } from "react-dom"
import { X, CalendarDays, User, Mail, Phone } from "lucide-react"

export default function BookingModal({ isOpen, onClose, property }) {
  if (!isOpen) return null

  const submit = async (e) => {
    e.preventDefault()

    const fd = new FormData(e.target)
    fd.append("property_id", property?.id || "")

    try {
      await fetch("http://localhost/real-estate-api/bookings/create.php", {
        method: "POST",
        body: fd,
      })
      // replace alert with toast if you add one later
      alert("Booking request sent. You will be contacted.")
      onClose()
    } catch (err) {
      console.error(err)
      alert("Failed to send booking — try again.")
    }
  }

  // modal markup (portal target is document.body)
  return createPortal(
    <div className="fixed inset-0 z-[9999] grid place-items-center">
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* modal card (small on desktop, responsive on mobile) */}
      <form
        onSubmit={submit}
        className="
          relative
          w-full max-w-md
          bg-white
          rounded-2xl
          shadow-2xl
          px-6 py-5
          space-y-4
          animate-scale-in
        "
        onClick={(e) => e.stopPropagation()}
      >
        {/* close */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 p-1.5 rounded-full hover:bg-slate-100"
        >
          <X size={18} />
        </button>

        {/* header */}
        <div>
          <h2 className="text-lg font-semibold text-primary">Book Inspection</h2>
          <p className="text-sm text-muted mt-1">We’ll contact you to confirm.</p>
        </div>

        {/* form fields */}
        <div className="space-y-3">
          <div className="relative">
            <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              name="name"
              required
              placeholder="Your name"
              className="w-full border rounded-lg pl-10 pr-3 py-2.5 text-sm focus:ring-2 focus:ring-primary outline-none"
            />
          </div>

          <div className="relative">
            <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              name="email"
              type="email"
              required
              placeholder="Email address"
              className="w-full border rounded-lg pl-10 pr-3 py-2.5 text-sm focus:ring-2 focus:ring-primary outline-none"
            />
          </div>

          <div className="relative">
            <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="tel"
              name="phone"
              required
              placeholder="Phone number"
              className="w-full border rounded-lg pl-10 pr-3 py-2.5 text-sm focus:ring-2 focus:ring-primary outline-none"
            />
          </div>

          <div className="relative">
            <CalendarDays size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              name="appointment_date"
              type="date"
              required
              className="w-full border rounded-lg pl-10 pr-3 py-2.5 text-sm focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-primary text-white py-2.5 rounded-xl text-sm shadow hover:shadow-md transition"
        >
          Confirm Booking
        </button>
      </form>
    </div>,
    document.body
  )
}
