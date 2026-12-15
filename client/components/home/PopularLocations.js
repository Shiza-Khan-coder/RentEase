import Link from "next/link";

const locations = [
  {
    name: "Karachi",
    properties: "248 properties",
    image:
      "https://www.qatarairways.com/content/dam/images/renditions/horizontal-hd/destinations/pakistan/karachi/hd-mazarequaid-karachi.jpg",
  },
  {
    name: "Lahore",
    properties: "186 properties",
    image: "/l6.jpg",
  },
  {
    name: "Islamabad",
    properties: "142 properties",
    image:
      "https://www.qatarairways.com/content/dam/images/renditions/horizontal-3/destinations/pakistan/islamabad/h3-islamabad-faisal-mosque-2.jpg",
  },
];

export default function PopularLocations() {
  return (
    <section className="relative overflow-hidden bg-[#f8f4ec] px-6 py-20 lg:px-10 lg:py-28">
      <div className="pointer-events-none absolute right-[-120px] top-[-120px] h-[320px] w-[320px] rounded-full bg-[#f9e7e8] opacity-50 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl">

        <div className="pointer-events-none absolute -left-10 top-16 select-none font-serif text-[130px] font-bold leading-none tracking-[-8px] text-[#26313f]/[0.04] sm:text-[180px] lg:text-[240px]">
  PLACES
</div>

<div className="pointer-events-none absolute -right-10 top-16 select-none font-serif text-[260px] font-bold leading-none text-[#8a9a82]/[0.12] lg:text-[380px]">
  03
</div>

        {/* HEADING */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="text-[10px] font-bold tracking-[2px] text-[#26313f]">
                03
              </span>

              <span className="h-px w-8 bg-[#c9c1b5]"></span>

              <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#8a9a82]">
                Discover your city
              </p>
            </div>

            <h2 className="font-serif text-4xl tracking-[-1.5px] text-[#26313f] sm:text-5xl">
              Popular locations
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-[#737a73]">
            Explore beautiful homes in some of the most sought-after cities
            across Pakistan.
          </p>

          

        </div>

        {/* LOCATIONS */}
        <div className="grid gap-6 md:grid-cols-3">

          {locations.map((location) => (
            <Link
              key={location.name}
              href="/properties"
              className="group relative h-[430px] overflow-hidden rounded-[30px] shadow-[0_18px_45px_rgba(38,49,63,0.16)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_28px_60px_rgba(38,49,63,0.24)]"
            >

              <img
                src={location.image}
                alt={location.name}
                className="absolute inset-0 h-full w-full object-cover brightness-[0.9] saturate-[0.88] sepia-[0.08] transition duration-700 group-hover:scale-105 group-hover:brightness-[0.82]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#111b18]/95 via-[#111b18]/25 to-transparent"></div>

              {/* CITY NUMBER */}
              <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-[10px] font-semibold text-white backdrop-blur-md">
                {String(locations.indexOf(location) + 1).padStart(2, "0")}
              </div>

              {/* CONTENT */}
              <div className="absolute bottom-0 left-0 right-0 p-7 text-white">

                <div className="flex items-end justify-between gap-4">

                  <div className="transition-transform duration-500 group-hover:-translate-y-2">

                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[2.5px] text-white/60">
                      Explore city
                    </p>

                    <h3 className="font-serif text-4xl tracking-[-1px]">
                      {location.name}
                    </h3>

                    <p className="mt-2 text-sm text-white/70">
                      {location.properties}
                    </p>

                  </div>

                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/15 text-xl backdrop-blur-md transition-all duration-500 group-hover:-rotate-45 group-hover:bg-[#efa3aa] group-hover:text-[#26313f]">
                    ↗
                  </span>

                </div>

                <div className="mt-0 max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:mt-5 group-hover:max-h-10 group-hover:opacity-100">
                  <span className="inline-flex rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#26313f]">
                    View homes →
                  </span>
                </div>

              </div>

            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}