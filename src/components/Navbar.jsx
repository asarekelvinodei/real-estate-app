import { Link, NavLink } from "react-router-dom"
import { useEffect, useLayoutEffect, useRef, useState } from "react"
import {
  Menu,
  X,
  Home,
  Grid,
  Info,
  Phone,
  MessageSquare,
  Mail,
} from "lucide-react"

/**
 * Navbar — robust layout fix
 * - Sets CSS var --nav-height
 * - Safely adjusts top padding of first content block (hero/main/section) to avoid big gaps
 * - Restores original padding on unmount
 * - Transparent -> solid on scroll
 * - Right-side drawer (footer pinned)
 *
 * Replace your existing Navbar.jsx with this.
 */

export default function Navbar() {
  const NAV_HEIGHT = 80 // px — tweak if you want a different navbar height
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const originalPaddingTopRef = useRef(null)
  const adjustedElRef = useRef(null)

  /* ensure css var exists BEFORE paint so CSS can use it if needed */
  useLayoutEffect(() => {
    document.documentElement.style.setProperty("--nav-height", `${NAV_HEIGHT}px`)
    setScrolled(window.scrollY > 5)
  }, [])

  /* scroll listener for navbar background */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 5)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  /* find first content element (hero/main/section) and adjust its padding-top if needed */
  useLayoutEffect(() => {
    // Selector list — common main/hero containers
    const selectors = [
      "main",
      "section.hero",
      ".hero",
      ".page",
      ".site-content",
      "#root > div", // fallback app root child
      "section"
    ]

    let target = null
    for (const s of selectors) {
      const el = document.querySelector(s)
      if (el && el !== document.body && el !== document.documentElement) {
        target = el
        break
      }
    }

    if (!target) return

    // save ref for restoring on unmount
    adjustedElRef.current = target

    const cs = window.getComputedStyle(target)
    const originalPaddingTop = parseFloat(cs.paddingTop || "0")
    originalPaddingTopRef.current = originalPaddingTop

    // If element has huge top padding (like tailwind py-28 -> 7rem -> 112px),
    // reduce it to NAV_HEIGHT + 12px so hero sits snugly under nav.
    // Otherwise ensure at least NAV_HEIGHT padding so navbar doesn't overlap.
    const largeThreshold = NAV_HEIGHT * 1.4 // heuristic
    let newPaddingTop = originalPaddingTop

    if (originalPaddingTop > largeThreshold) {
      newPaddingTop = NAV_HEIGHT + 12
    } else if (originalPaddingTop < NAV_HEIGHT) {
      newPaddingTop = NAV_HEIGHT
    } else {
      // keep original if it's already sensible
      newPaddingTop = originalPaddingTop
    }

    // apply only if change is meaningful (avoid touching pages unnecessarily)
    if (Math.abs(newPaddingTop - originalPaddingTop) > 0.5) {
      target.style.paddingTop = `${newPaddingTop}px`
    }

    return () => {
      // restore original padding on unmount
      const el = adjustedElRef.current
      if (el && originalPaddingTopRef.current != null) {
        el.style.paddingTop = `${originalPaddingTopRef.current}px`
      }
    }
  }, [])

  /* common keyboard & body lock behavior */
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
  }, [open])

  return (
    <>
      {/* NAVBAR (fixed) - no spacer here; we manage padding on the first content element */}
      <nav
        style={{ height: NAV_HEIGHT }}
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur border-b shadow-sm" : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-full">
          <div className="flex items-center justify-between h-full">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <Grid size={18} className="text-primary" />
              </div>
              <span className="text-lg md:text-2xl font-semibold text-primary">
                RealEstate
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-10">
              <div className="flex gap-6 text-sm font-medium text-muted">
                {[
                  { to: "/", label: "Home" },
                  { to: "/properties", label: "Properties" },
                  { to: "/about", label: "About" },
                ].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `relative transition ${
                        isActive ? "text-primary" : "hover:text-primary"
                      } after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>

              <button
                onClick={() => window.open("https://wa.me/233XXXXXXXXX", "_blank")}
                className="hidden lg:flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-2xl shadow hover:shadow-lg transition"
              >
                <MessageSquare size={16} />
                Contact
              </button>
            </div>

            <button
              onClick={() => setOpen(true)}
              className="md:hidden w-10 h-10 rounded-lg flex items-center justify-center hover:bg-gray-100"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE DRAWER */}
      <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}>
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          role="dialog"
          aria-modal="true"
          className={`absolute right-0 top-0 h-full w-[88%] max-w-sm bg-white shadow-2xl transform transition-transform duration-300 ${
            open ? "translate-x-0 drawer-open" : "translate-x-full"
          } rounded-tl-2xl rounded-bl-2xl flex flex-col`}
        >
          <div className="px-6 py-5 flex items-center justify-between border-b">
            <span className="font-semibold text-lg">Menu</span>
            <button
              onClick={() => setOpen(false)}
              className="w-9 h-9 rounded-md flex items-center justify-center hover:bg-gray-100"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 px-6 py-8 space-y-6 overflow-y-auto">
            {[
              { to: "/", label: "Home", icon: Home },
              { to: "/properties", label: "Properties", icon: Grid },
              { to: "/about", label: "About", icon: Info },
            ].map((item, i) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-4 animate-stagger delay-${i + 1} hover:text-primary`}
              >
                <span className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                  <item.icon size={18} />
                </span>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="px-6">
            {/* animated divider (expand when drawer has .drawer-open) */}
            <div className="drawer-divider my-3" aria-hidden />
          </div>

          <div className="px-6 py-6 border-t mt-auto">
            <div className="flex flex-col gap-3">
              <a
                href="mailto:asarekelvinodei@gmail.com"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 bg-primary text-white px-4 py-3 rounded-2xl shadow hover:shadow-lg"
              >
                <Mail size={16} />
                Email Us
              </a>

              <a
                href="https://wa.me/233XXXXXXXXX"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 border border-gray-200 px-4 py-3 rounded-2xl hover:bg-gray-50"
              >
                <Phone size={16} />
                WhatsApp
              </a>

              <p className="pt-3 text-xs text-muted text-center">© 2026 RealEstate</p>
            </div>
          </div>
        </aside>
      </div>
    </>
  )
}
