"use client";

import { useState } from "react";
import Link from "next/link";

const benefits = [
  {
    number: "01",
    title: "Verified properties",
    text: "Browse genuine listings with clear details, photos and pricing.",
  },
  {
    number: "02",
    title: "Easy to discover",
    text: "Find homes by location, property type, budget and lifestyle.",
  },
  {
    number: "03",
    title: "Made for renters",
    text: "A simple experience designed to make finding your next home easier.",
  },
];

export default function WhyRentEase() {
  const [activeBenefit, setActiveBenefit] = useState(null);

  return (
    <section className="relative overflow-hidden bg-[#fffdf8] px-6 py-20 lg:px-10 lg:py-32">
      {/* BACKGROUND WORD */}
      <div className="pointer-events-none absolute -left-10 top-10 select-none font-serif text-[170px] font-bold leading-none tracking-[-10px] text-[#26313f]/[0.035] sm:text-[240px] lg:text-[330px]">
        RENT
      </div>

      {/* DECORATIVE CIRCLE */}
      <div className="pointer-events-none absolute -right-24 top-[-80px] h-[300px] w-[300px] rounded-full border border-[#aabd9f]/30 lg:h-[420px] lg:w-[420px]">
        <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#eef2e9] opacity-70 blur-2xl"></div>
      </div>

      <div className="relative mx-auto max-w-7xl">

        {/* TOP LABEL */}
        <div className="mb-14 flex items-center gap-3">
          <span className="text-[10px] font-bold tracking-[2px] text-[#26313f]">
            04
          </span>

          <span className="h-px w-8 bg-[#c9c1b5]"></span>

          <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#8a9a82]">
            The RentEase difference
          </p>
        </div>

        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 lg:items-center">

          {/* LEFT */}
          <div className="relative">

            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#efa3aa] text-lg text-[#26313f] shadow-[0_10px_25px_rgba(239,163,170,0.25)]">
                ✦
              </div>

              <span className="text-[10px] font-semibold uppercase tracking-[2px] text-[#737a73]">
                Designed around you
              </span>
            </div>

            <h2 className="max-w-xl font-serif text-5xl leading-[0.98] tracking-[-2.5px] text-[#26313f] sm:text-6xl lg:text-[72px]">
              Renting should
              <br />
              feel
              <span className="relative ml-3 inline-block text-[#8a9a82]">
                simple.
                <span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-[#efa3aa]"></span>
              </span>
            </h2>

            <p className="mt-8 max-w-lg text-base leading-7 text-[#737a73]">
              We take the stress out of finding a place. Discover beautiful
              homes, compare your options and choose somewhere that actually
              feels like you.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/properties"
                className="group inline-flex items-center gap-3 rounded-full bg-[#26313f] px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#30483a] hover:shadow-[0_14px_30px_rgba(38,49,63,0.18)]"
              >
                Explore properties
                <span className="transition duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <span className="text-xs font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
                Find · Rent · Live
              </span>
            </div>

            {/* MINI STATS */}
            <div className="mt-12 flex max-w-md border-t border-[#e5ded3] pt-6">
              <div className="pr-8">
                <p className="font-serif text-3xl text-[#26313f]">9+</p>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
                  Homes
                </p>
              </div>

              <div className="border-l border-[#e5ded3] px-8">
                <p className="font-serif text-3xl text-[#26313f]">3</p>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
                  Cities
                </p>
              </div>

              <div className="border-l border-[#e5ded3] pl-8">
                <p className="font-serif text-3xl text-[#26313f]">6</p>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
                  Photos / home
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT */}
          <div className="relative">

            <div className="mb-5 flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#8a9a82]">
                Why people choose us
              </p>

              <span className="text-xs text-[#b0a89d]">
                Click to explore
              </span>
            </div>

            <div className="overflow-hidden rounded-[28px] border border-[#e4ddd2] bg-[#f8f4ec] shadow-[0_18px_50px_rgba(38,49,63,0.08)]">

              {benefits.map((benefit, index) => {
                const isActive = activeBenefit === index;

                return (
                  <button
                    key={benefit.number}
                    type="button"
                    onClick={() =>
                      setActiveBenefit(isActive ? null : index)
                    }
                    className={`group block w-full text-left px-6 py-7 transition-all duration-500 sm:px-8 sm:py-8 ${
                      index !== benefits.length - 1
                        ? "border-b border-[#e4ddd2]"
                        : ""
                    } ${
                      isActive
                        ? "bg-[#fffdf8]"
                        : "hover:bg-[#fffdf8]"
                    }`}
                  >
                    <div className="flex gap-5">

                      <div className="flex shrink-0 flex-col items-center">
                        <span
                          className={`font-serif text-sm transition-colors duration-300 ${
                            isActive
                              ? "text-[#efa3aa]"
                              : "text-[#8a9a82]"
                          }`}
                        >
                          {benefit.number}
                        </span>

                        <span
                          className={`mt-3 h-full min-h-[35px] w-px transition-colors duration-300 ${
                            isActive
                              ? "bg-[#efa3aa]"
                              : "bg-[#ddd5c9]"
                          }`}
                        ></span>
                      </div>

                      <div className="flex-1">

                        <h3
                          className={`font-serif text-2xl tracking-[-0.5px] transition-colors duration-300 sm:text-3xl ${
                            isActive
                              ? "text-[#30483a]"
                              : "text-[#26313f]"
                          }`}
                        >
                          {benefit.title}
                        </h3>

                        <div
                          className={`grid transition-all duration-500 ${
                            isActive
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="max-w-lg pt-3 text-sm leading-6 text-[#737a73]">
                              {benefit.text}
                            </p>

                            <div className="mt-5 h-px w-20 bg-[#efa3aa]"></div>
                          </div>
                        </div>

                      </div>

                    </div>
                  </button>
                );
              })}

            </div>

            {/* FLOATING TAG */}
            <div className="absolute -bottom-5 -left-5 hidden rounded-full border border-white/80 bg-[#26313f] px-5 py-3 text-[10px] font-semibold uppercase tracking-[1.5px] text-white shadow-xl sm:block">
              Your next chapter starts here ✦
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}