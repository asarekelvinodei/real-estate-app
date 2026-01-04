import { useParams } from "react-router-dom"
import { useState, useEffect, useRef } from "react"
import { Helmet } from "react-helmet"
import BookingModal from "../components/BookingModal.jsx"
import PageWrapper from "../components/PageWrapper.jsx"
import Reveal from "../components/Reveal.jsx"
import {
  MapPin,
  BedDouble,
  Bath,
  Ruler,
  Image as ImageIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react"

export default function PropertyDetails() {
  const { id } = useParams()

  const [property, setProperty] = useState(null)
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [galleryOpen, setGalleryOpen] = useState(false)

  const thumbsRef = useRef(null)

  useEffect(() => {
    fetch(`http://localhost/real-estate-api/properties/show.php?id=${id}`)
      .then(res => {
        if (!res.ok) throw new Error("Not found")
        return res.json()
      })
      .then(data => {
        setProperty(data)
        setActiveImageIndex(data?.images?.length ? 0 : -1)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-muted">
        Loading property…
      </div>
    )
  }

  if (!property) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-muted">
        Property not found.
      </div>
    )
  }

  const imgs = Array.isArray(property.images) ? property.images : []
  const total = imgs.length
  const activeImage = activeImageIndex >= 0 && imgs[activeImageIndex] ? imgs[activeImageIndex] : null
  const status = property.display_status || property.status
  const isLand = (property.type || "").toLowerCase() === "land"

  const scrollThumbIntoView = idx => {
    const container = thumbsRef.current
    if (!container) return
    const child = container.children[idx]
    if (!child) return
    const left = child.offsetLeft - container.offsetLeft - (container.clientWidth / 2 - child.clientWidth / 2)
    container.scrollTo({ left, behavior: "smooth" })
  }

  const gotoPrev = () => {
    if (total === 0) return
    setActiveImageIndex(i => {
      const next = (i - 1 + total) % total
      setTimeout(() => scrollThumbIntoView(next), 120)
      return next
    })
  }
  const gotoNext = () => {
    if (total === 0) return
    setActiveImageIndex(i => {
      const next = (i + 1) % total
      setTimeout(() => scrollThumbIntoView(next), 120)
      return next
    })
  }

  const thumbScroll = dir => {
    const container = thumbsRef.current
    if (!container) return
    const amount = container.clientWidth * 0.6
    container.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" })
  }

  return (
    <Reveal>
      <PageWrapper>
        <Helmet>
          <title>{property.title} | Property Details</title>
          <meta name="description" content={(property.description || "").slice(0, 160)} />
        </Helmet>

        <section className="relative overflow-hidden">
          <div className="relative max-w-7xl mx-auto px-6 py-12 md:py-20">
            {/* TITLE & LOCATION */}
            <div className="mb-6 md:mb-8">
              <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl text-primary leading-tight">
                {property.title}
              </h1>
              <div className="mt-3 flex flex-col md:flex-row md:items-center md:gap-4">
                <p className="flex items-center gap-2 text-muted">
                  <MapPin size={16} />
                  {property.location}
                </p>

                <div className="flex items-center gap-3 mt-3 md:mt-0">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/90 text-sm font-medium shadow">
                    {property.type || "Property"}
                  </span>

                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium shadow ${
                      status === "Available" ? "bg-green-100 text-green-800" : "bg-gray-800 text-white"
                    }`}
                  >
                    {status}
                  </span>

                  <span className="text-sm text-muted ml-2">
                    GHS {property.price ? Number(property.price).toLocaleString() : "—"}
                  </span>
                </div>
              </div>
            </div>

            {/* QUICK FACTS (BED/BATH/SIZE) — BEFORE IMAGES */}
            <div className="mb-8">
              {/* mobile: horizontal small cards; md+: 3-column grid */}
              <div className="flex gap-3 overflow-x-auto sm:overflow-visible sm:grid sm:grid-cols-3">
                {isLand ? (
                  <>
                    <div className="min-w-[140px] sm:min-w-0 bg-white border border-gray-100 rounded-2xl p-3 flex items-center gap-3 shadow-sm text-sm">
                      <Ruler className="text-muted" />
                      <div>
                        <p className="text-xs text-muted">Land Size</p>
                        <p className="text-sm sm:text-lg font-semibold">{property.size || "—"}</p>
                      </div>
                    </div>

                    <div className="min-w-[140px] sm:min-w-0 bg-white border border-gray-100 rounded-2xl p-3 flex items-center gap-3 shadow-sm text-sm">
                      <MapPin className="text-muted" />
                      <div>
                        <p className="text-xs text-muted">Zoning</p>
                        <p className="text-sm sm:text-lg font-semibold">{property.zoning || "General"}</p>
                      </div>
                    </div>

                    <div className="min-w-[140px] sm:min-w-0 bg-white border border-gray-100 rounded-2xl p-3 flex items-center gap-3 shadow-sm text-sm">
                      <Check className="text-muted" />
                      <div>
                        <p className="text-xs text-muted">Status</p>
                        <p className="text-sm sm:text-lg font-semibold">{status}</p>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="min-w-[110px] sm:min-w-0 bg-white border border-gray-100 rounded-2xl p-3 text-center shadow-sm text-sm">
                      <BedDouble className="mx-auto text-muted" />
                      <p className="text-xs text-muted mt-1">Bedrooms</p>
                      <p className="mt-1 text-sm sm:text-xl font-semibold">{property.bedrooms ?? "—"}</p>
                    </div>

                    <div className="min-w-[110px] sm:min-w-0 bg-white border border-gray-100 rounded-2xl p-3 text-center shadow-sm text-sm">
                      <Bath className="mx-auto text-muted" />
                      <p className="text-xs text-muted mt-1">Bathrooms</p>
                      <p className="mt-1 text-sm sm:text-xl font-semibold">{property.bathrooms ?? "—"}</p>
                    </div>

                    <div className="min-w-[110px] sm:min-w-0 bg-white border border-gray-100 rounded-2xl p-3 text-center shadow-sm text-sm">
                      <Ruler className="mx-auto text-muted" />
                      <p className="text-xs text-muted mt-1">Size</p>
                      <p className="mt-1 text-sm sm:text-xl font-semibold">{property.size || "—"}</p>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* MAIN GRID: images left, actions right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* IMAGES */}
              <div className="lg:col-span-8 space-y-4">
                <div className="relative rounded-[16px] overflow-hidden shadow-lg bg-black">
                  {/* big image */}
                  <img
                    src={
                      activeImage
                        ? `http://localhost/real-estate-api/uploads/properties/${activeImage}`
                        : property.images && property.images[0]
                        ? `http://localhost/real-estate-api/uploads/properties/${property.images[0]}`
                        : "/hero.jpg"
                    }
                    alt={property.title}
                    className="w-full h-[520px] object-cover"
                    draggable={false}
                  />

                  {/* overlay elements */}
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 pointer-events-auto">
                    <span className="inline-flex items-center bg-white/90 px-3 py-1 rounded-full text-sm font-medium shadow">
                      {property.type || "Property"}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 pointer-events-auto">
                    <span className="inline-flex items-center bg-primary text-white px-5 py-2 rounded-2xl text-lg font-semibold shadow-lg">
                      GHS {property.price ? Number(property.price).toLocaleString() : "—"}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4 pointer-events-auto flex gap-2">
                    <button
                      onClick={() => setGalleryOpen(true)}
                      className="bg-white/90 px-3 py-2 rounded-lg shadow flex items-center gap-2"
                      aria-label="Open gallery"
                    >
                      <Maximize2 size={16} />
                      <span className="text-sm">View all</span>
                    </button>
                  </div>

                  {/* prev/next arrows */}
                  {total > 1 && (
                    <>
                      <button
                        onClick={gotoPrev}
                        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white px-3 py-2 rounded-full shadow-md"
                        aria-label="Previous image"
                      >
                        <ChevronLeft />
                      </button>

                      <button
                        onClick={gotoNext}
                        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white px-3 py-2 rounded-full shadow-md"
                        aria-label="Next image"
                      >
                        <ChevronRight />
                      </button>
                    </>
                  )}

                  {/* image counter */}
                  <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-black/50 text-white text-sm">
                    {total === 0 ? "0 / 0" : `${activeImageIndex + 1} / ${total}`}
                  </div>
                </div>

                {/* thumbnails rail with scroll buttons */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => thumbScroll("left")}
                    className="hidden md:inline-flex items-center justify-center w-10 h-10 bg-white border rounded-xl shadow"
                    aria-label="Scroll thumbnails left"
                  >
                    <ChevronLeft />
                  </button>

                  <div
                    ref={thumbsRef}
                    className="flex gap-3 overflow-x-auto no-scrollbar py-2 px-1"
                    style={{ scrollBehavior: "smooth" }}
                  >
                    {imgs.length > 0 ? (
                      imgs.map((img, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            setActiveImageIndex(i)
                            scrollThumbIntoView(i)
                          }}
                          className={`flex-shrink-0 rounded-lg overflow-hidden border ${activeImageIndex === i ? "ring-2 ring-accent scale-105" : "border-transparent"} transition-transform`}
                          style={{ minWidth: 96 }}
                          aria-label={`Open image ${i + 1}`}
                        >
                          <img
                            src={`http://localhost/real-estate-api/uploads/properties/${img}`}
                            alt={`thumb-${i}`}
                            className="h-20 w-28 object-cover"
                            draggable={false}
                          />
                        </button>
                      ))
                    ) : (
                      <div className="flex items-center gap-3 text-muted px-4">
                        <ImageIcon />
                        <span>No images</span>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => thumbScroll("right")}
                    className="hidden md:inline-flex items-center justify-center w-10 h-10 bg-white border rounded-xl shadow"
                    aria-label="Scroll thumbnails right"
                  >
                    <ChevronRight />
                  </button>
                </div>
              </div>

              {/* ACTIONS (only booking & whatsapp) */}
              <div className="lg:col-span-4 space-y-4">
                <div className="bg-white border border-gray-100 rounded-[12px] p-4 shadow-sm">
                  <div className="grid grid-cols-1 gap-3">
                    {status === "Available" ? (
                      <button onClick={() => setOpen(true)} className="w-full bg-primary text-white py-3 rounded-2xl shadow">
                        Book Inspection
                      </button>
                    ) : (
                      <div className="w-full px-4 py-3 rounded-2xl bg-gray-100 text-center text-sm text-muted">
                        Not available for booking
                      </div>
                    )}

                    <a href={`https://wa.me/233XXXXXXXXX`} className="w-full text-center border rounded-2xl py-3">
                      Contact via WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* OVERVIEW & FEATURES */}
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white border border-gray-100 rounded-[12px] p-6 shadow-sm">
                  <h2 className="font-heading text-2xl text-primary mb-4">Overview</h2>
                  <p className="text-muted leading-relaxed whitespace-pre-line">{property.description || "No description provided."}</p>
                </div>

                <div>
                  <h3 className="font-heading text-xl text-primary mb-4">Features & Amenities</h3>
                  {Array.isArray(property.features) && property.features.length > 0 ? (
                    <ul className="grid sm:grid-cols-2 gap-3">
                      {property.features.map((f, i) => (
                        <li key={i} className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm">
                          <Check className="text-accent" />
                          <span className="text-muted">{f}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted">No features listed.</p>
                  )}
                </div>
              </div>

              <div>
                {isLand ? (
                  <div className="bg-white border border-gray-100 rounded-[12px] p-6 shadow-sm">
                    <h4 className="font-heading text-md text-primary mb-3">Land Details</h4>
                    <dl className="grid grid-cols-2 gap-3 text-sm text-muted">
                      <div>
                        <dt className="font-medium">Access</dt>
                        <dd>{property.access || "Road access"}</dd>
                      </div>
                      <div>
                        <dt className="font-medium">Water</dt>
                        <dd>{property.water || "Not specified"}</dd>
                      </div>
                      <div>
                        <dt className="font-medium">Electricity</dt>
                        <dd>{property.electricity || "Not specified"}</dd>
                      </div>
                      <div>
                        <dt className="font-medium">Coordinates</dt>
                        <dd>{property.coordinates || "—"}</dd>
                      </div>
                    </dl>
                  </div>
                ) : (
                  <div className="bg-white border border-gray-100 rounded-[12px] p-6 shadow-sm">
                    <h4 className="font-heading text-md text-primary mb-3">Property Details</h4>
                    <dl className="text-sm text-muted space-y-3">
                      <div>
                        <dt className="font-medium">Type</dt>
                        <dd>{property.type || "—"}</dd>
                      </div>
                      <div>
                        <dt className="font-medium">Bedrooms</dt>
                        <dd>{property.bedrooms ?? "—"}</dd>
                      </div>
                      <div>
                        <dt className="font-medium">Bathrooms</dt>
                        <dd>{property.bathrooms ?? "—"}</dd>
                      </div>
                      <div>
                        <dt className="font-medium">Size</dt>
                        <dd>{property.size || "—"}</dd>
                      </div>
                    </dl>
                  </div>
                )}
              </div>
            </div>

            {/* Booking modal */}
            <BookingModal isOpen={open} onClose={() => setOpen(false)} property={property} />
          </div>

          {/* Gallery modal (view all images grid + click to set active) */}
          {galleryOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6">
              <div className="bg-white rounded-2xl w-full max-w-5xl max-h-full overflow-auto p-6 relative">
                <button onClick={() => setGalleryOpen(false)} className="absolute top-4 right-4 p-2 rounded-full bg-gray-100">
                  <X />
                </button>

                <h3 className="text-xl font-semibold mb-4">Gallery</h3>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {imgs.length > 0 ? (
                    imgs.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setActiveImageIndex(i)
                          setGalleryOpen(false)
                          setTimeout(() => scrollThumbIntoView(i), 120)
                        }}
                        className="overflow-hidden rounded-lg border hover:scale-105 transition-transform"
                      >
                        <img
                          src={`http://localhost/real-estate-api/uploads/properties/${img}`}
                          alt={`gallery-${i}`}
                          className="object-cover w-full h-40"
                        />
                      </button>
                    ))
                  ) : (
                    <div className="col-span-full text-center text-muted py-8">
                      <ImageIcon size={36} />
                      <p className="mt-2">No images available.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </section>
      </PageWrapper>
    </Reveal>
  )
}
