"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    name: "Nova Villa",
    location: "DHA Phase 6, Karachi",
    price: "Rs. 185,000",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Cedar Villa",
    location: "F-7, Islamabad",
    price: "Rs. 220,000",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "The Sage House",
    location: "Bahria Town, Lahore",
    price: "Rs. 110,000",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85",
  },
];

export default function ExperienceBanner() {
  const [active, setActive] = useState(0);
  const [isMoving, setIsMoving] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsMoving(true);

      setTimeout(() => {
        setActive((prev) => (prev + 1) % slides.length);
        setIsMoving(false);
      }, 700);
    }, 2700);

    return () => clearInterval(timer);
  }, []);

  const current = slides[active];
  const next = slides[(active + 1) % slides.length];
  const previous = slides[(active + 2) % slides.length];

  return (
    <section className="relative overflow-hidden bg-[#f8f4ec] px-6 py-20 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[34px] bg-[#26313f] px-7 py-14 shadow-[0_25px_70px_rgba(38,49,63,0.18)] sm:px-12 lg:px-16 lg:py-16">

          <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#8a9a82]/20 blur-3xl"></div>
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-[#efa3aa]/10 blur-3xl"></div>

          <div className="pointer-events-none absolute -bottom-24 right-[-10px] select-none font-serif text-[170px] font-bold leading-none tracking-[-10px] text-white/[0.035] sm:text-[230px] lg:text-[300px]">
            LIVE
          </div>

          <div className="relative grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">

            {/* TEXT */}

            <div className="relative z-10 max-w-xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f19da5] text-sm text-[#26313f]">
                  ✦
                </span>

                <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#aabd9f]">
                  Your next home
                </p>
              </div>

              <h2 className="font-serif text-4xl leading-[1.02] tracking-[-1.5px] text-white sm:text-5xl lg:text-6xl">
                Find a place
                <br />
                that feels like
                <span className="text-[#efa3aa]"> yours.</span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-6 text-white/65 sm:text-base">
                Browse beautiful homes, discover new possibilities and find
                somewhere that fits the way you want to live.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="/properties"
                  className="rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#26313f] transition duration-300 hover:-translate-y-1 hover:bg-[#efa3aa]"
                >
                  Explore properties →
                </a>

                <span className="text-[10px] font-semibold uppercase tracking-[1.8px] text-white/35">
                  Find · Rent · Live
                </span>
              </div>
            </div>

            {/* ANIMATION AREA */}

            <div className="relative flex min-h-[500px] items-center justify-center">

              {/* ORBIT */}

              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.08]"></div>

              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]"></div>

              {/* LEFT ORBIT IMAGE */}

              <div
                className={`absolute left-[3%] top-1/2 h-28 w-36 -translate-y-1/2 overflow-hidden rounded-[20px] border-4 border-white/20 shadow-2xl transition-all duration-700 ease-in-out sm:left-[5%] lg:left-[8%] ${
                  isMoving
                    ? "-translate-x-8 -rotate-12 scale-90 opacity-40"
                    : "rotate-[-7deg] opacity-90"
                }`}
              >
                <img
                  src={previous.image}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>

              {/* TOP ORBIT IMAGE */}

              <div
                className={`absolute right-[5%] top-[7%] h-28 w-36 overflow-hidden rounded-[20px] border-4 border-white/20 shadow-2xl transition-all duration-700 ease-in-out sm:right-[9%] ${
                  isMoving
                    ? "translate-x-6 -translate-y-3 rotate-12 scale-90 opacity-40"
                    : "rotate-[7deg] opacity-90"
                }`}
              >
                <img
                  src={next.image}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>

              {/* BOTTOM ORBIT IMAGE */}

              <div
                className={`absolute bottom-[5%] right-[8%] h-24 w-32 overflow-hidden rounded-[18px] border-4 border-white/20 shadow-2xl transition-all duration-700 ease-in-out sm:right-[13%] ${
                  isMoving
                    ? "translate-x-8 translate-y-5 rotate-12 scale-90 opacity-30"
                    : "rotate-[-5deg] opacity-75"
                }`}
              >
                <img
                  src={slides[(active + 1) % slides.length].image}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>

              {/* PHONE */}

              <div
                className={`relative z-20 h-[455px] w-[225px] rounded-[35px] border-[7px] border-[#111820] bg-[#111820] p-1.5 shadow-[0_30px_80px_rgba(0,0,0,0.4)] transition-all duration-700 ease-in-out sm:h-[480px] sm:w-[238px] ${
                  isMoving
                    ? "scale-[0.97] -translate-x-4"
                    : "scale-100 translate-x-0"
                }`}
              >
                <div className="relative h-full overflow-hidden rounded-[28px] bg-[#fffdf8]">

                  {/* PHONE CAMERA */}

                  <div className="absolute left-1/2 top-2 z-30 h-5 w-20 -translate-x-1/2 rounded-full bg-[#111820]"></div>

                  {/* PROPERTY IMAGE */}

                  <div className="relative h-[250px] overflow-hidden">

                    <img
                      src={current.image}
                      alt={current.name}
                      className={`h-full w-full object-cover transition-all duration-700 ease-in-out ${
                        isMoving
                          ? "translate-x-[-18%] scale-105 opacity-80"
                          : "translate-x-0 scale-100 opacity-100"
                      }`}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#111820]/40 to-transparent"></div>

                    <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[1px] text-[#30483a] shadow-lg">
                      ✓ Verified
                    </div>
                  </div>

                  {/* PHONE CONTENT */}

                  <div className="px-4 py-4">

                    <p className="text-[8px] font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
                      Featured home
                    </p>

                    <h3 className="mt-2 font-serif text-xl text-[#26313f]">
                      {current.name}
                    </h3>

                    <p className="mt-1 text-[10px] text-[#737a73]">
                      {current.location}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-[#e8e1d7] pt-4">
                      <div>
                        <p className="text-[8px] uppercase tracking-[1px] text-[#8a9a82]">
                          Monthly rent
                        </p>

                        <p className="mt-1 text-xs font-semibold text-[#26313f]">
                          {current.price}
                        </p>
                      </div>

                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eef2e9] text-xs text-[#30483a]">
                        →
                      </span>
                    </div>
                  </div>

                  {/* SLIDER DOTS */}

                  <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                    {slides.map((_, index) => (
                      <span
                        key={index}
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          active === index
                            ? "w-5 bg-[#efa3aa]"
                            : "w-1.5 bg-[#d8d0c4]"
                        }`}
                      ></span>
                    ))}
                  </div>
                </div>
              </div>

              {/* SMALL LABEL */}

              <div className="absolute bottom-[2%] left-[5%] hidden rounded-full border border-white/10 bg-white/10 px-4 py-2 text-[9px] font-semibold uppercase tracking-[1.5px] text-white/60 backdrop-blur-md sm:block">
                Discover · Compare · Choose
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
