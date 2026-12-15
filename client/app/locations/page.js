import Link from "next/link";
import LocationMapWrapper from "@/components/locations/LocationMapWrapper";

const locations = [
  {
  city: "Karachi",
  areas: "DHA • Clifton • Bahria Town",
  properties: "3 properties",
  image:
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
},
{
  city: "Lahore",
  areas: "Bahria Town • Gulberg • DHA",
  properties: "3 properties",
  image:
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
},
  {
    city: "Islamabad",
    areas: "F-7 • E-11 • DHA Phase 2",
    properties: "3 properties",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
  },
];

export default function LocationsPage() {
  return (
    <main className="min-h-screen bg-[#f8f4ec]">
      <section className="px-6 pb-16 pt-12 lg:px-10 lg:pb-24">
        <div className="mx-auto max-w-7xl">

          <Link
            href="/"
            className="inline-flex items-center rounded-full border border-[#d8d0c4] bg-[#fffdf8] px-4 py-2 text-sm font-medium text-[#59635c] transition hover:-translate-x-0.5 hover:border-[#aabd9f] hover:bg-[#eef2e9]"
          >
            ← Back to home
          </Link>

          <div className="mt-12 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[3px] text-[#8a9a82]">
              Explore Pakistan
            </p>

            <h1 className="mt-3 font-serif text-5xl leading-tight tracking-[-2px] text-[#26313f] sm:text-6xl">
              Find a place in a city you love.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-[#737a73]">
              Explore beautiful rental homes across some of Pakistan's most
              popular residential areas.
            </p>
          </div>

          {/* LOCATION CARDS */}
          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {locations.map((location) => (
              <article
                key={location.city}
                className="group overflow-hidden rounded-[30px] bg-[#fffdf8] shadow-[0_12px_35px_rgba(38,49,63,0.06)]"
              >
                <div className="relative h-[360px] overflow-hidden">
                  <img
                    src={location.image}
                    alt={location.city}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#17201d]/65 via-transparent to-transparent"></div>

                  <div className="absolute bottom-6 left-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#e8eee4]">
                      {location.properties}
                    </p>

                    <h2 className="mt-1 font-serif text-4xl text-white">
                      {location.city}
                    </h2>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-sm text-[#737a73]">
                    {location.areas}
                  </p>

                  <Link
                    href={`/properties?location=${location.city}`}
                    className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[1.5px] text-[#30483a] transition hover:text-[#efa3aa]"
                  >
                    Explore properties
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* REAL MAP SECTION */}
          <section className="mt-16 overflow-hidden rounded-[32px] border border-[#e1d9cd] bg-[#fffdf8] shadow-[0_12px_35px_rgba(38,49,63,0.05)]">
            <div className="grid lg:grid-cols-[0.75fr_1.25fr]">

              <div className="flex flex-col justify-center px-7 py-12 sm:px-10 lg:px-12">
                <p className="text-xs font-semibold uppercase tracking-[3px] text-[#8a9a82]">
                  Explore by city
                </p>

                <h2 className="mt-3 font-serif text-4xl leading-tight tracking-[-1px] text-[#26313f] sm:text-5xl">
                  Find your place on the map.
                </h2>

                <p className="mt-5 max-w-md text-sm leading-7 text-[#737a73]">
                  Explore available RentEase properties across Karachi,
                  Lahore and Islamabad.
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {["Karachi", "Lahore", "Islamabad"].map((city) => (
                    <Link
                      key={city}
                      href={`/properties?location=${city}`}
                      className="rounded-full border border-[#d9d0c3] bg-[#f8f4ec] px-4 py-2 text-xs font-medium text-[#59635c] transition hover:border-[#aabd9f] hover:bg-[#eef2e9]"
                    >
                      {city}
                    </Link>
                  ))}
                </div>

                <Link
                  href="/properties"
                  className="mt-8 inline-flex w-fit rounded-full bg-[#26313f] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#30483a]"
                >
                  View all properties →
                </Link>
              </div>

              <LocationMapWrapper />

            </div>
          </section>

        </div>
      </section>
    </main>
  );
}