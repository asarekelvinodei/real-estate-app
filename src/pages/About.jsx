import PageWrapper from "../components/PageWrapper.jsx"
import Reveal from "../components/Reveal.jsx"

export default function About() {
  return (
    <PageWrapper>

      {/* HERO */}
      <Reveal>
        <section className="relative py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-transparent"></div>

          <div className="relative max-w-5xl mx-auto px-6 text-center">
            <h1 className="text-5xl font-bold text-primary">
              About Our Company
            </h1>
            <p className="mt-6 text-lg text-muted max-w-2xl mx-auto">
              We connect people with quality properties through a simple,
              transparent, and professional process.
            </p>
          </div>
        </section>
      </Reveal>

      {/* WHO WE ARE */}
      <Reveal>
        <section className="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-20 items-center">

          {/* TEXT */}
          <div>
            <h2 className="text-3xl font-semibold text-primary mb-6">
              Who We Are
            </h2>
            <p className="text-muted leading-relaxed mb-6">
              We are a modern real estate platform focused on helping individuals
              and families find properties that match their needs, lifestyle,
              and budget. Our listings are carefully selected to ensure quality,
              transparency, and value.
            </p>
            <p className="text-muted leading-relaxed">
              Whether you are searching for a home, an apartment, or an
              investment property, we provide clear information and a smooth
              inspection booking process.
            </p>
          </div>

          {/* IMAGE */}
          <div className="relative">
            <div className="absolute -inset-8 bg-green-100/40 rounded-[40px] blur-2xl"></div>
            <img
              src="/house4.jpg"
              alt="Modern property"
              className="relative rounded-[32px] shadow-xl"
            />
          </div>
        </section>
      </Reveal>

      {/* WHAT WE DO */}
      <Reveal>
        <section className="bg-slate-50 py-28">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl font-semibold text-primary mb-16 text-center">
              What We Do
            </h2>

            <div className="grid md:grid-cols-3 gap-12">

              <div className="bg-white p-8 rounded-3xl shadow-sm">
                <h3 className="text-xl font-semibold mb-4">
                  Property Listings
                </h3>
                <p className="text-muted leading-relaxed">
                  We showcase quality residential and commercial properties
                  with clear pricing, images, and availability status.
                </p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm">
                <h3 className="text-xl font-semibold mb-4">
                  Inspection Booking
                </h3>
                <p className="text-muted leading-relaxed">
                  Clients can easily book inspections for available properties
                  without complicated registration processes.
                </p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm">
                <h3 className="text-xl font-semibold mb-4">
                  Client Support
                </h3>
                <p className="text-muted leading-relaxed">
                  We provide responsive support and direct communication to
                  help clients make informed property decisions.
                </p>
              </div>

            </div>
          </div>
        </section>
      </Reveal>

      {/* VALUES */}
      <Reveal>
        <section className="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-20">

          <div>
            <h2 className="text-3xl font-semibold text-primary mb-6">
              Our Values
            </h2>
            <ul className="space-y-4 text-muted">
              <li>✔ Transparency in listings and pricing</li>
              <li>✔ Professional and ethical conduct</li>
              <li>✔ Client-focused service delivery</li>
              <li>✔ Quality over quantity</li>
            </ul>
          </div>

          <div className="bg-slate-100 rounded-[32px] p-10">
            <p className="text-muted leading-relaxed text-lg">
              Our approach is built on trust and simplicity. We believe property
              decisions should be based on clear information, honest guidance,
              and a smooth process from viewing to inspection.
            </p>
          </div>
        </section>
      </Reveal>

      {/* CTA */}
      <Reveal>
        <section className="py-32 text-center">
          <h2 className="text-3xl font-semibold text-primary mb-6">
            Ready to Find a Property?
          </h2>
          <p className="text-muted mb-10">
            Browse our listings or contact us to book an inspection.
          </p>
          <a
            href="/properties"
            className="inline-block bg-primary text-white px-10 py-5 rounded-2xl shadow hover:shadow-lg transition"
          >
            View Properties
          </a>
        </section>
      </Reveal>

    </PageWrapper>
  )
}
