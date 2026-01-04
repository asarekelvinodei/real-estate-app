import { Link } from "react-router-dom"

export default function Footer() {
  return (
    <footer className="relative mt-32 bg-slate-200 border-t border-slate-300 overflow-hidden">

      {/* Decorative shapes */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-green-300/30 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-4 gap-14">

        {/* BRAND */}
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-slate-900">RealEstate</h3>
          <p className="text-sm leading-relaxed text-slate-700">
            Premium property listings with modern inspection booking and
            a seamless browsing experience.
          </p>
        </div>

        {/* NAV */}
        <div>
          <h4 className="font-semibold text-slate-900 mb-4">Navigation</h4>
          <ul className="space-y-3 text-sm text-slate-700">
            <li><Link to="/" className="hover:text-primary">Home</Link></li>
            <li><Link to="/properties" className="hover:text-primary">Properties</Link></li>
            <li><Link to="#" className="hover:text-primary">About</Link></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="font-semibold text-slate-900 mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-slate-700">
            <li>📍 Accra, Ghana</li>
            <li>📞 +233 XX XXX XXXX</li>
            <li>✉ info@realestate.com</li>
          </ul>
        </div>

        {/* CTA */}
        <div className="bg-slate-100 border border-slate-300 rounded-3xl p-6 shadow-sm">
          <h4 className="font-semibold text-slate-900 mb-4">Quick Enquiry</h4>
          <p className="text-sm text-slate-700 mb-6">
            Book inspections or make enquiries instantly.
          </p>
          <a
            href="https://wa.me/233XXXXXXXXX"
            className="block text-center bg-primary text-white py-3 rounded-xl shadow hover:shadow-md transition"
          >
            WhatsApp Us
          </a>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-slate-300">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center text-xs text-slate-600">
          © {new Date().getFullYear()} RealEstate. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
