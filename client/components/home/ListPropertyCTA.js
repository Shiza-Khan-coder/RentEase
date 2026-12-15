import Link from "next/link";

export default function ListPropertyCTA() {
  return (
    <section className="relative overflow-hidden bg-[#f8f4ec] px-6 py-20 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        <div className="relative overflow-hidden rounded-[34px] bg-[#30483a] px-7 py-16 shadow-[0_24px_60px_rgba(48,72,58,0.18)] sm:px-12 lg:px-20 lg:py-20">

          {/* GIANT BACKGROUND WORD */}
          <div className="pointer-events-none absolute -bottom-20 -right-5 select-none font-serif text-[180px] font-bold leading-none tracking-[-12px] text-white/[0.055] sm:text-[250px] lg:text-[350px]">
            EASE
          </div>

          {/* SOFT GLOWS */}
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#8a9a82]/20 blur-3xl"></div>

          <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-[#efa3aa]/10 blur-3xl"></div>

          {/* CUTE FLOATING DOT */}
          <div className="absolute right-[24%] top-10 hidden h-14 w-14 rotate-12 items-center justify-center rounded-full bg-[#efa3aa] text-xl text-[#26313f] shadow-lg sm:flex">
            ✦
          </div>

          <div className="absolute right-[18%] top-24 hidden text-sm text-[#f2c1c5]/70 sm:block">
            ✦
          </div>

          <div className="absolute bottom-10 left-[48%] hidden text-xs text-white/30 sm:block">
            · · ·
          </div>

          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">

            <div className="max-w-2xl">

              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-sm text-[#f2c1c5] backdrop-blur-sm">
                  ♡
                </span>

                <p className="text-xs font-semibold uppercase tracking-[3px] text-[#d9a0a7]">
                  Have a property?
                </p>
              </div>

              <h2 className="font-serif text-4xl leading-tight tracking-[-1.5px] text-white sm:text-5xl lg:text-6xl">
                Turn your space into
                <span className="text-[#f2c1c5]">
                  {" "}
                  someone's home.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-7 text-white/70">
                List your property on RentEase and connect with people looking
                for a place they can call home.
              </p>

            </div>

            <Link
              href="/list-property"
              className="group relative inline-flex w-fit items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#26313f] shadow-[0_10px_30px_rgba(0,0,0,0.12)] transition duration-300 hover:-translate-y-1 hover:bg-[#f2c1c5] hover:shadow-[0_15px_35px_rgba(239,163,170,0.25)]"
            >
              List your property

              <span className="text-lg transition duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

          </div>
        </div>

      </div>
    </section>
  );
}