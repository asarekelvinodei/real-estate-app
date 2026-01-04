import { useEffect, useState } from "react"
import PropertyCard from "../components/PropertyCard.jsx"
import Reveal from "../components/Reveal.jsx"
import PageWrapper from "../components/PageWrapper.jsx"
import { Helmet } from "react-helmet"
import {
  Home,
  Building2,
  Landmark,
  Warehouse,
  ChevronDown,
  SearchX,
} from "lucide-react"

const NAVBAR_HEIGHT = 80

/* FIXED ORDER */
const TYPE_ORDER = ["House", "Apartment", "Land", "Commercial", "Other"]

const TYPE_META = {
  House: Home,
  Apartment: Building2,
  Land: Landmark,
  Commercial: Warehouse,
  Other: Home,
}

export default function Properties() {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [sort, setSort] = useState("newest")

  // which types are open (expanded). default: all collapsed
  const [openTypes, setOpenTypes] = useState({})

  useEffect(() => {
    fetch("http://localhost/real-estate-api/properties/get.php")
      .then(res => res.json())
      .then(data => {
        setProperties(data)
        setLoading(false)

        // initialize open state for types (collapsed)
        const initial = {}
        TYPE_ORDER.forEach(t => (initial[t] = false))
        // include any other types from data
        Object.keys(
          data.reduce((acc, p) => {
            const t = p.type || "Other"
            acc[t] = true
            return acc
          }, {})
        ).forEach(t => {
          if (!(t in initial)) initial[t] = false
        })
        setOpenTypes(initial)
      })
      .catch(() => {
        setLoading(false)
        // ensure keys exist anyway
        const fallback = {}
        TYPE_ORDER.forEach(t => (fallback[t] = false))
        setOpenTypes(fallback)
      })
  }, [])

  /* GROUP BY TYPE */
  const groupedByType = properties.reduce((acc, p) => {
    const type = p.type || "Other"
    if (!acc[type]) acc[type] = []
    acc[type].push(p)
    return acc
  }, {})

  /* SORT INSIDE A TYPE */
  const sortList = list => {
    const arr = [...list]
    if (sort === "price-asc") return arr.sort((a, b) => a.price - b.price)
    if (sort === "price-desc") return arr.sort((a, b) => b.price - a.price)
    return arr.sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at)
    )
  }

  const toggleType = type => {
    setOpenTypes(prev => ({ ...prev, [type]: !prev[type] }))
  }

  return (
    <PageWrapper>
      <Helmet>
        <title>Browse Properties</title>
      </Helmet>

      <section
        className="max-w-7xl mx-auto px-6 space-y-8"
        style={{ paddingTop: NAVBAR_HEIGHT + 24, paddingBottom: 96 }}
      >
        {/* header + sort */}
        <div className="flex items-center justify-between">
          <h1 className="font-heading text-4xl text-primary">Browse Properties</h1>

          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="border rounded-xl px-4 py-2 bg-white"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price (Low → High)</option>
            <option value="price-desc">Price (High → Low)</option>
          </select>
        </div>

        {/* loading skeleton */}
        {loading && (
          <div className="grid md:grid-cols-3 gap-10">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-80 bg-white rounded-3xl animate-pulse" />
            ))}
          </div>
        )}

        {/* types in fixed order */}
        {!loading &&
          TYPE_ORDER.map(type => {
            const Icon = TYPE_META[type] || Home
            const list = sortList(groupedByType[type] || [])

            const isOpen = openTypes[type] === true

            return (
              <div key={type} className="bg-transparent">
                {/* header (clickable) */}
                <button
                  onClick={() => toggleType(type)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between bg-white border rounded-2xl px-5 py-4 shadow-soft hover:shadow-softLg transition"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-primary-light text-primary">
                      <Icon size={20} />
                    </div>

                    <div className="text-left">
                      <div className="flex items-baseline gap-3">
                        <h2 className="font-heading text-lg text-primary">{type}</h2>
                        <span className="text-sm text-muted">· {list.length}</span>
                      </div>

                      <p className="text-xs text-muted mt-1">
                        {list.length > 0 ? `${list[0].location ?? ""}` : "No listings yet"}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`flex items-center transform transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <ChevronDown />
                  </div>
                </button>

                {/* collapsible content */}
                <div className="mt-4">
                  {isOpen ? (
                    list.length > 0 ? (
                      <div className="grid md:grid-cols-3 gap-8">
                        {list.map((p, i) => (
                          <Reveal key={p.id} delay={i * 0.03}>
                            <PropertyCard property={p} />
                          </Reveal>
                        ))}
                      </div>
                    ) : (
                      <div className="py-12 text-center text-muted border rounded-2xl bg-white">
                        <SearchX size={44} className="mx-auto mb-3 opacity-40" />
                        <p>No properties available yet.</p>
                      </div>
                    )
                  ) : null}
                </div>
              </div>
            )
          })}
      </section>
    </PageWrapper>
  )
}
