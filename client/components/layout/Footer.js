import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#26313f] px-6 pb-8 pt-16 text-white lg:px-10">

      {/* SOFT MAGIC GLOWS */}
      <div className="pointer-events-none absolute -left-32 top-[-100px] h-80 w-80 rounded-full bg-[#aabd9f]/10 blur-3xl"></div>

      <div className="pointer-events-none absolute -right-24 bottom-[-120px] h-96 w-96 rounded-full bg-[#efa3aa]/10 blur-3xl"></div>

      {/* GIANT BACKGROUND WORD */}
      <div className="pointer-events-none absolute -bottom-16 right-[-10px] select-none font-serif text-[180px] font-bold leading-none tracking-[-10px] text-white/[0.035] sm:text-[250px] lg:text-[330px]">
        HOME
      </div>

      {/* TINY STARS */}
      <div className="pointer-events-none absolute left-[43%] top-16 hidden text-[#efa3aa]/60 sm:block">
        ✦
      </div>

      <div className="pointer-events-none absolute right-[28%] top-28 hidden text-xs text-[#aabd9f]/50 sm:block">
        ✦
      </div>

      <div className="pointer-events-none absolute bottom-32 left-[58%] hidden text-[10px] text-white/20 sm:block">
        ✦
      </div>

      <div className="relative mx-auto max-w-7xl">

        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">

          {/* BRAND */}
          <div>

            <Link href="/" className="group inline-block">
              <div className="flex items-center gap-2 font-serif text-3xl tracking-[-1.5px]">
                <span>Rent</span>
                <span className="text-[#efa3aa]">Ease</span>

                <span className="text-sm text-[#efa3aa] opacity-0 transition duration-300 group-hover:translate-y-[-4px] group-hover:opacity-100">
                  ✦
                </span>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-white/60">
              Find a place that feels like home. Discover beautiful properties
              across Pakistan with RentEase.
            </p>

            {/* LITTLE TAG */}
            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[9px] font-semibold uppercase tracking-[2px] text-white/50 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#efa3aa]"></span>
              Find · Rent · Live
            </div>

          </div>

          {/* EXPLORE */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[2px] text-[#aabd9f]">
              Explore
            </h3>

            <div className="flex flex-col gap-3 text-sm text-white/60">
              <Link href="/" className="transition hover:translate-x-1 hover:text-white">
                Home
              </Link>

              <Link
                href="/properties"
                className="transition hover:translate-x-1 hover:text-white"
              >
                Properties
              </Link>

              <Link
                href="/locations"
                className="transition hover:translate-x-1 hover:text-white"
              >
                Locations
              </Link>
            </div>
          </div>

          {/* RENTEASE */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[2px] text-[#aabd9f]">
              RentEase
            </h3>

            <div className="flex flex-col gap-3 text-sm text-white/60">
              <Link
                href="/about"
                className="transition hover:translate-x-1 hover:text-white"
              >
                About us
              </Link>

              <Link
                href="/list-property"
                className="transition hover:translate-x-1 hover:text-white"
              >
                List Property
              </Link>

              <Link
                href="/login"
                className="transition hover:translate-x-1 hover:text-white"
              >
                Sign In
              </Link>
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[2px] text-[#aabd9f]">
              Contact
            </h3>

            <div className="space-y-3 text-sm text-white/60">
              <p className="transition hover:text-white">
                hello@rentease.pk
              </p>

              <p>Pakistan</p>
            </div>

            {/* FLOATING SPARKLE */}
            <div className="mt-7 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#efa3aa] shadow-[0_0_30px_rgba(239,163,170,0.08)]">
              ✦
            </div>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="flex flex-col justify-between gap-4 pt-7 text-xs text-white/40 sm:flex-row">
          <p>© 2026 RentEase. All rights reserved.</p>

          <div className="flex gap-5">
            <Link href="#" className="transition hover:text-white">
              Privacy
            </Link>

            <Link href="#" className="transition hover:text-white">
              Terms
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}