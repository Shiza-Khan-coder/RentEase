"use client";

import { useState } from "react";
import Link from "next/link";

export default function PropertyCard({ property }) {
  const [liked, setLiked] = useState(false);

  return (
    <article className="group">
      <div className="relative h-[470px] overflow-hidden rounded-[30px] bg-[#e8dfd1]">

        <div className="absolute inset-x-0 bottom-0 h-[225px] bg-[#fffdf8] px-6 pb-6 pt-8">

          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-serif text-[27px] leading-tight tracking-[-0.8px] text-[#26313f]">
                {property.name}
              </h3>

              <p className="mt-2 text-sm text-[#7a8178]">
                {property.location}
              </p>
            </div>

            <div className="shrink-0 text-right">
              <p className="text-[17px] font-semibold text-[#26313f]">
                Rs. {property.price.toLocaleString()}
              </p>

              <p className="mt-1 text-[10px] uppercase tracking-[1px] text-[#9a9d96]">
                Monthly
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4 text-[12px] text-[#697169]">
            <span>{property.beds} Beds</span>

            <span className="h-1 w-1 rounded-full bg-[#efa3aa]"></span>

            <span>{property.baths} Baths</span>

            <span className="h-1 w-1 rounded-full bg-[#efa3aa]"></span>

            <span>{property.area.toLocaleString()} sqft</span>
          </div>

          <div className="mt-5 h-px bg-[#e8e1d7]"></div>

          <p className="mt-4 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
            Available for rent
          </p>
        </div>

        <div className="absolute inset-x-0 top-2 h-[400px] overflow-hidden rounded-[30px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[145px]">

          <img
            src={property.image}
            alt={property.name}
            className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#17201d]/45 via-transparent to-[#17201d]/10"></div>

          <div className="absolute left-5 top-5 rounded-full bg-[#fffdf8]/90 px-4 py-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#30483a] backdrop-blur-md">
            {property.type}
          </div>

          <button
            type="button"
            onClick={() => setLiked(!liked)}
            className={`absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#fffdf8]/90 text-[22px] backdrop-blur-md transition duration-300 hover:scale-105 ${
              liked ? "text-[#efa3aa]" : "text-[#26313f]"
            }`}
            aria-label="Save property"
          >
            {liked ? "♥" : "♡"}
          </button>

          {property.featured && (
            <div className="absolute bottom-5 left-5 rounded-full bg-[#30483a]/90 px-4 py-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-white backdrop-blur-md">
              Featured
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between px-1 pt-5">
        <span className="text-[11px] uppercase tracking-[1.5px] text-[#9a9d96]">
          {property.city}
        </span>

        <Link
          href={`/properties/${property.id}`}
          className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[1.5px] text-[#30483a] transition duration-300 hover:text-[#efa3aa]"
        >
          View property
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </article>
  );
}