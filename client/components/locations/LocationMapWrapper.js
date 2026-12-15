"use client";

import dynamic from "next/dynamic";

const LocationMap = dynamic(
  () => import("./LocationMap"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[500px] w-full animate-pulse rounded-[28px] bg-[#e8dfd1]" />
    ),
  }
);

export default function LocationMapWrapper() {
  return <LocationMap />;
}