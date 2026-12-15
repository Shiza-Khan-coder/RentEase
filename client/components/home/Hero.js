"use client";

import { useState } from "react";
import Link from "next/link";
import CustomSelect from "./CustomSelect";

export default function Hero() {
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [budget, setBudget] = useState("");

  function handleSearch(event) {
    event.preventDefault();

    const params = new URLSearchParams();

    if (location) {
      params.set("location", location);
    }

    if (propertyType) {
      params.set("type", propertyType);
    }

    if (budget) {
      params.set("budget", budget);
    }

    const query = params.toString();

    window.location.href = query
      ? `/properties?${query}`
      : "/properties";
  }

  return (
    <section className="relative overflow-hidden bg-[#f8f4ec] px-6 pb-20 pt-8 lg:px-10 lg:pb-28 lg:pt-10">

      <div className="mx-auto max-w-7xl">

        {/* HERO IMAGE */}
        <div className="relative rounded-[34px]">

          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90"
            alt="Beautiful modern home"
            className="hero-image h-[620px] w-full object-cover sm:h-[680px] lg:h-[700px]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#17201d]/75 via-[#17201d]/25 to-[#17201d]/10"></div>

          {/* TOP LABEL */}
          <div className="absolute left-6 top-6 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-[10px] font-semibold uppercase tracking-[2px] text-white backdrop-blur-md sm:left-8 sm:top-8">
            Find your next home
          </div>

          {/* MAIN TEXT */}
          <div className="absolute left-6 right-6 top-[125px] sm:left-10 sm:right-10 sm:top-[145px] lg:left-14 lg:top-[150px]">

            <p className="text-xs font-semibold uppercase tracking-[3px] text-[#dce6d8]">
              RentEase
            </p>

            <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[0.95] tracking-[-2px] text-white sm:text-6xl lg:text-7xl">
              A place that
              <br />
              feels like home.
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-6 text-white/80 sm:text-base">
              Discover beautiful rental homes in the places you love,
              without the usual hassle.
            </p>

          </div>

          {/* FLOATING PROPERTY CARD */}
          <div className="hero-floating-card absolute right-6 top-6 hidden w-[245px] rounded-[24px] border border-white/25 bg-[#fffdf8]/90 p-4 shadow-2xl backdrop-blur-xl sm:block lg:right-8 lg:top-8">

            <div className="flex items-center justify-between">
              <p className="text-[9px] font-semibold uppercase tracking-[1.8px] text-[#8a9a82]">
                Featured home
              </p>

              <span className="rounded-full bg-[#eef2e9] px-2.5 py-1 text-[9px] font-semibold text-[#30483a]">
                NEW
              </span>
            </div>

            <div className="mt-3 overflow-hidden rounded-[17px]">
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=700&q=85"
                alt="Nova Villa"
                className="h-[125px] w-full object-cover"
              />
            </div>

            <h3 className="mt-3 font-serif text-xl text-[#26313f]">
              Nova Villa
            </h3>

            <p className="mt-1 text-xs text-[#737a73]">
              DHA Phase 6, Karachi
            </p>

            <div className="mt-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-[#26313f]">
                Rs. 185,000
              </p>

              <Link
                href="/properties/1"
                className="text-[10px] font-semibold uppercase tracking-[1px] text-[#30483a] hover:text-[#efa3aa]"
              >
                View →
              </Link>
            </div>

          </div>

          {/* SEARCH */}
          <form
            onSubmit={handleSearch}
            className="absolute bottom-7 left-6 right-6 rounded-[25px] border border-white/30 bg-[#fffdf8]/95 p-3 shadow-2xl backdrop-blur-xl sm:bottom-8 sm:left-8 sm:right-8 lg:bottom-9 lg:left-14 lg:right-14"
          >

            <div className="grid gap-2 lg:grid-cols-[1.2fr_1fr_1fr_auto]">

              {/* LOCATION */}
              <div className="rounded-[18px] bg-[#f8f4ec] px-4 py-3">
                <label className="block text-[9px] font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
                  Location
                </label>

                <CustomSelect
  value={location || "Anywhere"}
  options={["Anywhere", "Karachi", "Lahore", "Islamabad"]}
  onChange={(value) =>
    setLocation(value === "Anywhere" ? "" : value)
  }
/>
              </div>

              {/* TYPE */}
              <div className="rounded-[18px] bg-[#f8f4ec] px-4 py-3">
                <label className="block text-[9px] font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
                  Property type
                </label>

               <CustomSelect
  value={propertyType || "All types"}
  options={["All types", "Apartment", "House", "Villa"]}
  onChange={(value) =>
    setPropertyType(value === "All types" ? "" : value)
  }
/>
              </div>

              {/* BUDGET */}
              <div className="rounded-[18px] bg-[#f8f4ec] px-4 py-3">
                <label className="block text-[9px] font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
                  Monthly budget
                </label>

                <CustomSelect
  value={budget || "Any budget"}
  options={[
    "Any budget",
    "Under Rs. 50,000",
    "Rs. 50k – 100k",
    "Rs. 100k – 200k",
    "Rs. 200,000+",
  ]}
  onChange={(value) => {
    if (value === "Any budget") {
      setBudget("");
    } else if (value === "Rs. 50k – 100k") {
      setBudget("Rs. 50,000 – 100,000");
    } else if (value === "Rs. 100k – 200k") {
      setBudget("Rs. 100,000 – 200,000");
    } else {
      setBudget(value);
    }
  }}
/>
              </div>

              {/* SEARCH BUTTON */}
              <button
                type="submit"
                className="rounded-[18px] bg-[#26313f] px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#30483a]"
              >
                Search homes →
              </button>

            </div>
          </form>

        </div>

        {/* STATS */}
        <div className="grid grid-cols-3 gap-4 px-2 pt-8 sm:px-5 lg:max-w-2xl">

          <div>
            <p className="font-serif text-3xl text-[#26313f]">
              9+
            </p>

            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
              Properties
            </p>
          </div>

          <div className="border-l border-[#ddd5c9] pl-5">
            <p className="font-serif text-3xl text-[#26313f]">
              3
            </p>

            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
              Cities
            </p>
          </div>

          <div className="border-l border-[#ddd5c9] pl-5">
            <p className="font-serif text-3xl text-[#26313f]">
              6
            </p>

            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
              Photos / home
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}