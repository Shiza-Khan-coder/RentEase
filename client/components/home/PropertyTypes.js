import Link from "next/link";

const types = [
  {
    name: "Apartments",
    count: "124 properties",
    image:
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=85",
    hoverImage:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Villas",
    count: "86 properties",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    hoverImage:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Houses",
    count: "103 properties",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
    hoverImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Studios",
    count: "57 properties",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    hoverImage:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
  },
];

export default function PropertyTypes() {
  return (
    <section className="relative overflow-hidden bg-[#fffdf8] px-6 py-20 lg:px-10 lg:py-28">
      <div className="pointer-events-none absolute left-[-120px] top-[-100px] h-[300px] w-[300px] rounded-full bg-[#eef2e9] opacity-70 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl">

        <div className="pointer-events-none absolute -right-10 top-10 select-none font-serif text-[130px] font-bold leading-none tracking-[-8px] text-[#8a9a82]/[0.06] sm:text-[180px] lg:text-[240px]">
  LIFESTYLE
</div>

        <div className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="text-[10px] font-bold tracking-[2px] text-[#26313f]">
              02
            </span>

            <span className="h-px w-8 bg-[#c9c1b5]"></span>

            <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#8a9a82]">
              Explore your options
            </p>
          </div>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="max-w-xl font-serif text-4xl leading-tight tracking-[-1.5px] text-[#26313f] sm:text-5xl">
              Find a space that fits your lifestyle.
            </h2>

            <p className="max-w-md text-sm leading-6 text-[#436343]">
              From peaceful studios to spacious family villas, discover a
              property that feels right for you.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {types.map((type) => (
            <Link
              key={type.name}
              href="/properties"
              className="group relative h-[390px] overflow-hidden rounded-[28px] shadow-[0_190px_55px_rgba(38,49,63,0.08)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_28px_60px_rgba(38,49,63,0.14)]"
            >
              <img
                src={type.image}
                alt={type.name}
                className="absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-0"
              />

              <img
                src={type.hoverImage}
                alt=""
                className="absolute inset-0 h-full w-full scale-105 object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-100 group-hover:opacity-100"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#17201d]/90 via-[#17201d]/25 to-transparent"></div>

              <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[1.5px] text-white backdrop-blur-md">
                RentEase
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 text-white transition-transform duration-500 ease-out group-hover:-translate-y-3">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-3xl tracking-[-0.5px]">
                      {type.name}
                    </h3>

                    <p className="mt-1 text-sm text-white/70">
                      {type.count}
                    </p>
                  </div>

                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-lg backdrop-blur-md transition-all duration-500 group-hover:-rotate-45 group-hover:bg-[#efa3aa]">
                    ↗
                  </span>
                </div>

                <div className="mt-0 max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:mt-4 group-hover:max-h-10 group-hover:opacity-100">
                  <span className="inline-flex rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#26313f]">
                    Explore properties →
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