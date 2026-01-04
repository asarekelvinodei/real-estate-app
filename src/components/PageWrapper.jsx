import { useEffect, useState } from "react"

/**
 * PageWrapper
 * - Detects page header (nav/header) and automatically applies
 *   an exact top offset when the header is fixed or sticky.
 * - Works across desktop / mobile and updates on resize.
 */
export default function PageWrapper({ children }) {
  const [paddingTop, setPaddingTop] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    function updatePadding() {
      try {
        // find likely header element (tries common selectors)
        const header =
          document.querySelector("header") ||
          document.querySelector("nav") ||
          document.querySelector(".navbar") ||
          null

        if (!header) {
          setPaddingTop(0)
          return
        }

        const style = window.getComputedStyle(header)
        const pos = style.position // e.g. 'fixed', 'sticky', 'relative', 'static'
        const rect = header.getBoundingClientRect()
        const height = Math.ceil(rect.height) || 0

        // If header is removed from flow (fixed) OR sticky (can overlap),
        // apply padding equal to header height. Otherwise no offset.
        if (pos === "fixed" || pos === "sticky") {
          setPaddingTop(height)
        } else {
          setPaddingTop(0)
        }
      } catch (err) {
        setPaddingTop(0)
      }
    }

    // initial calculation
    updatePadding()

    // recalc on resize / orientation change
    window.addEventListener("resize", updatePadding)
    window.addEventListener("orientationchange", updatePadding)

    // observe header size changes if supported
    let ro = null
    const headerEl = document.querySelector("header") || document.querySelector("nav")
    if (headerEl && "ResizeObserver" in window) {
      ro = new ResizeObserver(() => updatePadding())
      ro.observe(headerEl)
    }

    return () => {
      window.removeEventListener("resize", updatePadding)
      window.removeEventListener("orientationchange", updatePadding)
      if (ro && headerEl) ro.unobserve(headerEl)
    }
  }, [])

  // Inline style ensures this runs immediately without depending on classes.
  return (
    <div
      className={`page ${mounted ? "page-enter" : "page-exit"}`}
      style={{ paddingTop: paddingTop }}
    >
      {children}
    </div>
  )
}
