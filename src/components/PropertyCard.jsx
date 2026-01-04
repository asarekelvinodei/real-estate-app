import { Link } from "react-router-dom"
import { MapPin, BedDouble, Bath, Ruler, Tag } from "lucide-react"

export default function PropertyCard({ property }) {
  const status = property.display_status || property.status

  return (
    <Link
      to={`/properties/${property.id}`}
      className="
        group block
        bg-white
        rounded-[28px]
        border border-gray-100
        shadow-soft
        hover:shadow-softLg
        transition-all duration-300
        overflow-hidden
      "
    >
      {/* ======================
          IMAGE SECTION
      ====================== */}
      <div className="relative h-64 overflow-hidden">

        <img
          src={`http://localhost/real-estate-api/uploads/properties/${property.images?.[0]}`}
          alt={property.title}
          className="
            h-full w-full object-cover
            transition-transform duration-700
            group-hover:scale-110
          "
        />

        {/* SOFT GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent"></div>

        {/* STATUS BADGE */}
        <div className="absolute top-4 left-4">
          <span
            className={`
              inline-flex items-center gap-2
              px-4 py-2
              rounded-full
              text-xs font-medium
              backdrop-blur-md
              ${
                status === "Available"
                  ? "bg-white/90 text-primary"
                  : "bg-black/70 text-white"
              }
            `}
          >
            <Tag size={13} />
            {status}
          </span>
        </div>

        {/* PRICE BADGE (LUXURY) */}
        <div className="absolute bottom-4 right-4">
          <span
            className="
              inline-block
              bg-primary text-white
              px-6 py-2.5
              rounded-2xl
              text-sm font-semibold
              shadow-soft
              tracking-wide
            "
          >
            GHS {Number(property.price).toLocaleString()}
          </span>
        </div>
      </div>

      {/* ======================
          CONTENT
      ====================== */}
      <div className="p-6 space-y-4">

        <h3 className="font-heading text-xl text-primary leading-snug">
          {property.title}
        </h3>

        <p className="flex items-center gap-2 text-sm text-muted">
          <MapPin size={15} />
          {property.location}
        </p>

        {/* META */}
        <div className="flex items-center gap-6 text-sm text-gray-600">
          {property.bedrooms && (
            <span className="flex items-center gap-1">
              <BedDouble size={16} />
              {property.bedrooms}
            </span>
          )}

          {property.bathrooms && (
            <span className="flex items-center gap-1">
              <Bath size={16} />
              {property.bathrooms}
            </span>
          )}

          {property.size && (
            <span className="flex items-center gap-1">
              <Ruler size={16} />
              {property.size}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
