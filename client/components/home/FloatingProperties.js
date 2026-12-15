const properties = [
  {
    name: "Azure Kitchen",
    location: "DHA Phase 6, Karachi",
    price: "Rs. 95,000",
    image:
      "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1000&q=90",
  },
  {
    name: "Sunlit Lounge",
    location: "Gulberg III, Lahore",
    price: "Rs. 85,000",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=90",
  },
  {
    name: "Sage Bedroom",
    location: "F-7, Islamabad",
    price: "Rs. 110,000",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=90",
  },
];

export default function FloatingProperties() {
  return (
    <section className="relative overflow-hidden bg-[#f8f4ec] px-6 py-20 lg:px-10 lg:py-24">
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#eef2e9] blur-3xl"></div>

      <div className="mx-auto max-w-7xl">
        <div className="relative min-h-[540px] overflow-hidden rounded-[34px] bg-[#fffdf8] px-7 py-12 shadow-[0_20px_60px_rgba(38,49,63,0.07)] sm:px-12 lg:min-h-[590px] lg:px-16">

          <div className="pointer-events-none absolute -bottom-20 -right-10 select-none font-serif text-[180px] font-bold leading-none tracking-[-10px] text-[#26313f]/[0.025] sm:text-[250px] lg:text-[330px]">
            HOMES
          </div>

          <div className="relative z-10 max-w-xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="text-[10px] font-bold tracking-[2px] text-[#26313f]">
                ✦
              </span>

              <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#8a9a82]">
                A few places to inspire you
              </p>
            </div>

            <h2 className="font-serif text-4xl leading-tight tracking-[-1.5px] text-[#26313f] sm:text-5xl">
              Maybe your next
              <br />
              home is already here.
            </h2>

            <p className="mt-5 max-w-md text-sm leading-6 text-[#737a73]">
              Take a look around. Beautiful spaces, different cities and
              somewhere waiting to feel like yours.
            </p>
          </div>

          <div className="relative mx-auto mt-10 h-[320px] max-w-5xl sm:h-[350px] lg:mt-[-10px] lg:h-[390px]">

            {/* LEFT CARD */}
            <div className="relative mx-auto mt-10 h-[350px] max-w-5xl lg:mt-[-10px] lg:h-[390px]">

  {/* LEFT CARD */}
  <div className="floating-property-left absolute left-[2%] top-[22%] z-10 w-[200px] rotate-[-8deg] sm:left-[8%] sm:w-[225px] lg:left-[12%] lg:w-[250px]">
    <div className="overflow-hidden rounded-[22px] border border-white bg-white p-2 shadow-[0_22px_50px_rgba(38,49,63,0.18)]">
      <img
        src={properties[1].image}
        alt={properties[1].name}
        className="h-[135px] w-full rounded-[16px] object-cover sm:h-[150px]"
      />

      <div className="px-2 pb-2 pt-3">
        <p className="text-[8px] font-semibold uppercase tracking-[1.5px] text-[#efa3aa]">
          Warm & cozy
        </p>
        <h3 className="mt-1 font-serif text-lg text-[#26313f]">
          {properties[1].name}
        </h3>
        <p className="mt-1 text-[9px] text-[#737a73]">
          {properties[1].location}
        </p>
        <p className="mt-3 text-xs font-semibold text-[#30483a]">
          {properties[1].price}
        </p>
      </div>
    </div>
  </div>

  {/* CENTER CARD */}
  <div className="floating-property-center absolute left-1/2 top-[0%] z-30 w-[235px] -translate-x-1/2 sm:w-[270px] lg:w-[300px]">
    <div className="overflow-hidden rounded-[25px] border border-white bg-white p-2 shadow-[0_28px_65px_rgba(38,49,63,0.22)]">

      <div className="relative">
        <img
          src={properties[0].image}
          alt={properties[0].name}
          className="h-[175px] w-full rounded-[18px] object-cover sm:h-[190px] lg:h-[205px]"
        />

        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[1px] text-[#30483a] backdrop-blur-sm">
          ✦ Featured
        </span>
      </div>

      <div className="px-3 pb-3 pt-3">
        <p className="text-[8px] font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
          Modern kitchen
        </p>

        <h3 className="mt-1 font-serif text-xl text-[#26313f]">
          {properties[0].name}
        </h3>

        <p className="mt-1 text-[10px] text-[#737a73]">
          {properties[0].location}
        </p>

        <p className="mt-3 text-xs font-semibold text-[#26313f]">
          {properties[0].price}
          <span className="font-normal text-[#9a9d98]"> / month</span>
        </p>
      </div>
    </div>
  </div>

  {/* RIGHT CARD */}
  <div className="floating-property-right absolute right-[2%] top-[30%] z-10 w-[200px] rotate-[8deg] sm:right-[8%] sm:w-[225px] lg:right-[12%] lg:w-[250px]">
    <div className="overflow-hidden rounded-[22px] border border-white bg-white p-2 shadow-[0_22px_50px_rgba(38,49,63,0.18)]">
      <img
        src={properties[2].image}
        alt={properties[2].name}
        className="h-[135px] w-full rounded-[16px] object-cover sm:h-[150px]"
      />

      <div className="px-2 pb-2 pt-3">
        <p className="text-[8px] font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
          Calm & natural
        </p>

        <h3 className="mt-1 font-serif text-lg text-[#26313f]">
          {properties[2].name}
        </h3>

        <p className="mt-1 text-[9px] text-[#737a73]">
          {properties[2].location}
        </p>

        <p className="mt-3 text-xs font-semibold text-[#30483a]">
          {properties[2].price}
        </p>
      </div>
    </div>
  </div>

</div>

            {/* CENTER CARD */}
            <div className="floating-property-center absolute left-1/2 top-[2%] z-20 w-[225px] -translate-x-1/2 sm:w-[260px] lg:w-[290px]">
              <div className="overflow-hidden rounded-[25px] border border-white bg-white p-2 shadow-[0_28px_65px_rgba(38,49,63,0.22)]">

                <div className="relative">
                  <img
                    src={properties[0].image}
                    alt={properties[0].name}
                    className="h-[170px] w-full rounded-[18px] object-cover sm:h-[190px] lg:h-[205px]"
                  />

                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[1px] text-[#30483a] backdrop-blur-sm">
                    ✦ Featured
                  </span>
                </div>

                <div className="px-3 pb-3 pt-3">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <p className="text-[8px] font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
                        Modern kitchen
                      </p>

                      <h3 className="mt-1 font-serif text-xl text-[#26313f]">
                        {properties[0].name}
                      </h3>

                      <p className="mt-1 text-[10px] text-[#737a73]">
                        {properties[0].location}
                      </p>
                    </div>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eef2e9] text-xs text-[#30483a]">
                      →
                    </span>
                  </div>

                  <p className="mt-3 text-xs font-semibold text-[#26313f]">
                    {properties[0].price}
                    <span className="font-normal text-[#9a9d98]">
                      {" "}
                      / month
                    </span>
                  </p>
                </div>
              </div>
            </div>


{/* double */}
 <div className="floating-property-center absolute left-1/2 top-[2%] z-20 w-[225px] -translate-x-1/2 sm:w-[260px] lg:w-[290px]">
              <div className="overflow-hidden rounded-[25px] border border-white bg-white p-2 shadow-[0_28px_65px_rgba(38,49,63,0.22)]">

                <div className="relative">
                  <img
                    src={properties[0].image}
                    alt={properties[0].name}
                    className="h-[170px] w-full rounded-[18px] object-cover sm:h-[190px] lg:h-[205px]"
                  />

                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[1px] text-[#30483a] backdrop-blur-sm">
                    ✦ Featured
                  </span>
                </div>

                <div className="px-3 pb-3 pt-3">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <p className="text-[8px] font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
                        Modern kitchen
                      </p>

                      <h3 className="mt-1 font-serif text-xl text-[#26313f]">
                        {properties[0].name}
                      </h3>

                      <p className="mt-1 text-[10px] text-[#737a73]">
                        {properties[0].location}
                      </p>
                    </div>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eef2e9] text-xs text-[#30483a]">
                      →
                    </span>
                  </div>

                  <p className="mt-3 text-xs font-semibold text-[#26313f]">
                    {properties[0].price}
                    <span className="font-normal text-[#9a9d98]">
                      {" "}
                      / month
                    </span>
                  </p>
                </div>
              </div>
            </div>
            {/* double */}


            {/* RIGHT CARD */}
            <div className="floating-property-right absolute right-[-3%] top-[28%] w-[190px] rotate-[8deg] sm:right-[2%] sm:w-[220px] lg:right-[5%] lg:w-[245px]">
              <div className="overflow-hidden rounded-[22px] border border-white bg-white p-2 shadow-[0_22px_50px_rgba(38,49,63,0.18)]">
                <img
                  src={properties[2].image}
                  alt={properties[2].name}
                  className="h-[135px] w-full rounded-[16px] object-cover sm:h-[155px]"
                />

                <div className="px-2 pb-2 pt-3">
                  <p className="text-[8px] font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
                    Calm & natural
                  </p>

                  <h3 className="mt-1 font-serif text-lg text-[#26313f]">
                    {properties[2].name}
                  </h3>

                  <p className="mt-1 text-[9px] text-[#737a73]">
                    {properties[2].location}
                  </p>

                  <p className="mt-3 text-xs font-semibold text-[#30483a]">
                    {properties[2].price}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}