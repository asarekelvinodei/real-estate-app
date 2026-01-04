import { useEffect, useState } from "react"
import { Navigate } from "react-router-dom"

export default function RequireAdmin({ children }) {
  const [status, setStatus] = useState("checking")
  // status: checking | authorized | unauthorized

  useEffect(() => {
    fetch("http://localhost/real-estate-api/auth/check.php", {
      credentials: "include",
    })
      .then(res => {
        if (res.ok) {
          setStatus("authorized")
        } else {
          setStatus("unauthorized")
        }
      })
      .catch(() => setStatus("unauthorized"))
  }, [])

  if (status === "checking") {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted">
        Checking authentication…
      </div>
    )
  }

  if (status === "unauthorized") {
    return <Navigate to="/admin/login" replace />
  }

  return children
}
