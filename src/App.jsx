import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"

import Navbar from "./components/Navbar.jsx"
import Footer from "./components/Footer.jsx"

import Home from "./pages/Home.jsx"
import Properties from "./pages/Properties.jsx"
import PropertyDetails from "./pages/PropertyDetails.jsx"
import About from "./pages/About.jsx"

import AdminDashboard from "./pages/admin/AdminDashboard.jsx"
import AdminProperties from "./pages/admin/AdminProperties.jsx"
import AdminBookings from "./pages/admin/AdminBookings.jsx"

import AdminLogin from "./pages/admin/AdminLogin.jsx"
import RequireAdmin from "./components/admin/RequireAdmin.jsx"

import AdminAddProperty from "./pages/admin/AdminAddProperty.jsx"
import EditProperty from "./pages/admin/EditProperty.jsx"

function Layout() {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith("/admin")

  return (
    <>
      {/* PUBLIC NAVBAR */}
      {!isAdmin && <Navbar />}

      {/* ===== ROUTES (no global pt-28 here) ===== */}
      <div>
        <Routes>
          {/* PUBLIC ROUTES */}
          <Route path="/" element={<Home />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/properties/:id" element={<PropertyDetails />} />
          <Route path="/about" element={<About />} />

          {/* ADMIN ROUTES */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected admin routes */}
          <Route
            path="/admin"
            element={
              <RequireAdmin>
                <AdminDashboard />
              </RequireAdmin>
            }
          />
          <Route
            path="/admin/properties"
            element={
              <RequireAdmin>
                <AdminProperties />
              </RequireAdmin>
            }
          />
          <Route
            path="/admin/bookings"
            element={
              <RequireAdmin>
                <AdminBookings />
              </RequireAdmin>
            }
          />
          <Route
            path="/admin/properties/add"
            element={
              <RequireAdmin>
                <AdminAddProperty />
              </RequireAdmin>
            }
          />
          <Route
            path="/admin/properties/edit/:id"
            element={
              <RequireAdmin>
                <EditProperty />
              </RequireAdmin>
            }
          />
        </Routes>
      </div>

      {/* PUBLIC FOOTER */}
      {!isAdmin && <Footer />}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}
