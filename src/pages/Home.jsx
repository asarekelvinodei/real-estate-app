import { Link, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { Helmet } from "react-helmet"
import PageWrapper from "../components/PageWrapper.jsx"
import {
  Star,
  Sparkles,
  Image as ImageIcon,
  Home as HomeIcon,
  MapPin,
  ShieldCheck,
} from "lucide-react"

/* SETTINGS */
const HERO_INTERVAL_MS = 10000

/* HERO */
function Hero({ images = [], onBrowse }) {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    if (!images.length) return
    const t = setTimeout(
      () => setIdx(i => (i + 1) % images.length),
      HERO_INTERVAL_MS
    )
    return () => clearTimeout(t)
  }, [idx, images])

  return (
    <section className="relative w-full overflow-hidden">
      {/* Background slideshow */}
      <div className="absolute inset-0">
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              i === idx ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Dark gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,.8) 0%, rgba(0,0,0,.45) 40%, rgba(0,0,0,.15) 70%, rgba(0,0,0,0) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-28 md:py-36">
        <div className="max-w-2xl text-white">
          <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm mb-6">
            <Sparkles size={16} /> Premium Listings
          </span>

          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
            Find Your <br />
            <span className="text-accent">Dream Home</span>
          </h1>

          <p className="mt-6 text-lg text-white/90">
            Luxury homes, apartments and land carefully curated across Ghana.
          </p>

          <div className="mt-10 flex gap-4">
            <button
              onClick={onBrowse}
              className="bg-primary px-8 py-4 rounded-2xl shadow-lg flex items-center gap-2"
            >
              Browse Properties <Star size={16} />
            </button>

            <button
              onClick={() =>
                window.scrollTo({
                  top: document.documentElement.clientHeight * 0.9,
                  behavior: "smooth",
                })
              }
              className="border border-white/30 px-6 py-4 rounded-2xl"
            >
              View Featured
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const [heroImages, setHeroImages] = useState([])
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("http://localhost/real-estate-api/properties/get.php")
      .then(r => r.json())
      .then(data => {
        const props = Array.isArray(data) ? data : []

        /* HERO IMAGES */
        const heroImgs = props
          .filter(p => p.images?.length)
          .slice(0, 6)
          .map(p => `http://localhost/real-estate-api/uploads/properties/${p.images[0]}`)
        setHeroImages(heroImgs.length ? heroImgs : ["/hero.jpg"])

        /* FEATURED (EXACTLY 3) */
        const shuffled = [...props].sort(() => 0.5 - Math.random())
        const picked = shuffled.slice(0, 3).map(p => ({
          id: p.id,
          title: p.title,
          location: p.location,
          price: p.price,
          image: p.images?.length
            ? `http://localhost/real-estate-api/uploads/properties/${p.images[0]}`
            : "/hero.jpg",
          imageCount: p.images?.length || 0,
        }))
        setFeatured(picked)

        setLoading(false)
      })
      .catch(() => {
        setHeroImages(["/hero.jpg"])
        setFeatured([])
        setLoading(false)
      })
  }, [])

  const handleBrowse = () => {
    navigate("/properties")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="overflow-x-hidden">
      <PageWrapper>
        <Helmet>
          <title>Luxury Real Estate in Ghana</title>
        </Helmet>

        <Hero images={heroImages} onBrowse={handleBrowse} />

        {/* FEATURED */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="font-heading text-3xl md:text-4xl mb-12">
            Featured Properties
          </h2>

          {loading ? (
            <div className="grid md:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-64 bg-gray-100 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {featured.map(p => (
                <Link key={p.id} to={`/properties/${p.id}`} className="group">
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden group-hover:-translate-y-1 transition">
                    <div className="relative h-64">
                      <img src={p.image} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40" />
                      <div className="absolute bottom-4 left-4 bg-primary px-4 py-2 rounded-xl text-white">
                        GHS {Number(p.price).toLocaleString()}
                      </div>
                    </div>

                    <div className="p-5">
                      <h3 className="font-semibold text-lg">{p.title}</h3>
                      <p className="text-muted mt-2 flex items-center gap-2">
                        <MapPin size={14} /> {p.location}
                      </p>

                      <div className="mt-4 flex items-center gap-2 text-sm text-muted">
                        <ImageIcon size={16} />
                        {p.imageCount} photos
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* ELEGANT INFO SECTION */}
        <section className="bg-slate-50 py-20">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
            <div>
              <HomeIcon size={32} className="text-primary mb-4" />
              <h3 className="font-semibold text-xl mb-2">Premium Listings</h3>
              <p className="text-muted">
                Only carefully verified properties with accurate information.
              </p>
            </div>

            <div>
              <MapPin size={32} className="text-primary mb-4" />
              <h3 className="font-semibold text-xl mb-2">Prime Locations</h3>
              <p className="text-muted">
                Properties located in the most desirable areas across Ghana.
              </p>
            </div>

            <div>
              <ShieldCheck size={32} className="text-primary mb-4" />
              <h3 className="font-semibold text-xl mb-2">Trusted Process</h3>
              <p className="text-muted">
                Secure booking, transparent process, and professional support.
              </p>
            </div>
          </div>
        </section>
      </PageWrapper>
    </div>
  )
}
