"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PropertyCard from "@/components/properties/PropertyCard";

function CustomSelect({ value, onChange, options }) {
  const [open, setOpen] = useState(false);

  const selectedOption = options.find(
    (option) => option.value === value
  );

  function handleSelect(option) {
    onChange(option.value);
    setOpen(false);
  }

  return (
    <div className="relative mt-2">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`flex w-full items-center justify-between rounded-2xl bg-transparent text-left text-sm text-[#26313f] outline-none transition ${
          open ? "text-[#30483a]" : ""
        }`}
      >
        <span>{selectedOption?.label || value}</span>

        <span
          className={`ml-3 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#eef2e9] text-xs text-[#59635c] transition duration-300 ${
            open ? "rotate-180" : ""
          }`}
        >
          ↓
        </span>
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-[calc(100%+12px)] z-50 overflow-hidden rounded-2xl border border-[#ddd5c9] bg-[#fffdf8] p-1.5 shadow-[0_18px_45px_rgba(38,49,63,0.14)]">
          {options.map((option) => {
            const selected = option.value === value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleSelect(option)}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm transition ${
                  selected
                    ? "bg-[#eef2e9] font-medium text-[#30483a]"
                    : "text-[#59635c] hover:bg-[#f9e7e8] hover:text-[#26313f]"
                }`}
              >
                <span>{option.label}</span>

                {selected && (
                  <span className="text-xs text-[#efa3aa]">✓</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function PropertiesPage() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("All properties");
  const [budget, setBudget] = useState("Any budget");
  const [sort, setSort] = useState("Newest first");
  const [searchApplied, setSearchApplied] = useState(false);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await fetch(
          "https://rentease-production-327d42b2.up.railway.app/api/properties"
        );
        const data = await response.json();

        setProperties(data);
      } catch (error) {
        console.error("Failed to fetch properties:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const urlLocation = params.get("location");
    const urlType = params.get("type");
    const urlBudget = params.get("budget");

    if (urlLocation) {
      setLocation(urlLocation);
    }

    if (urlType) {
      setPropertyType(urlType);
    }

    if (urlBudget) {
      setBudget(urlBudget);
    }

    if (urlLocation || urlType || urlBudget) {
      setSearchApplied(true);
    }
  }, []);

  let filteredProperties = [...properties];

  if (searchApplied || location) {
    if (location.trim() !== "") {
      filteredProperties = filteredProperties.filter((property) => {
        const searchText = location.toLowerCase();

        return (
          property.city.toLowerCase().includes(searchText) ||
          property.location.toLowerCase().includes(searchText)
        );
      });
    }

    if (propertyType !== "All properties") {
      filteredProperties = filteredProperties.filter(
        (property) =>
          property.type.toLowerCase() === propertyType.toLowerCase()
      );
    }

    if (budget !== "Any budget") {
      if (budget === "Under Rs. 50,000") {
        filteredProperties = filteredProperties.filter(
          (property) => property.price < 50000
        );
      }

      if (budget === "Rs. 50,000 – 100,000") {
        filteredProperties = filteredProperties.filter(
          (property) =>
            property.price >= 50000 && property.price <= 100000
        );
      }

      if (budget === "Rs. 100,000 – 200,000") {
        filteredProperties = filteredProperties.filter(
          (property) =>
            property.price > 100000 && property.price <= 200000
        );
      }

      if (budget === "Rs. 200,000+") {
        filteredProperties = filteredProperties.filter(
          (property) => property.price > 200000
        );
      }
    }
  }

  if (sort === "Low to high") {
    filteredProperties.sort((a, b) => a.price - b.price);
  }

  if (sort === "High to low") {
    filteredProperties.sort((a, b) => b.price - a.price);
  }

  if (sort === "Most spacious") {
    filteredProperties.sort((a, b) => b.area - a.area);
  }

  function handleSearch(event) {
    event.preventDefault();
    setSearchApplied(true);
  }

  function handleReset() {
    setLocation("");
    setPropertyType("All properties");
    setBudget("Any budget");
    setSort("Newest first");
    setSearchApplied(false);

    window.history.replaceState({}, "", "/properties");
  }

  return (
    <main className="min-h-screen bg-[#f8f4ec]">
      <Navbar />

      <section className="px-6 pb-16 pt-12 lg:px-10 lg:pb-24">
        <div className="mx-auto max-w-7xl">

          <Link
            href="/"
            className="inline-flex items-center rounded-full border border-[#d8d0c4] bg-[#fffdf8] px-4 py-2 text-sm font-medium text-[#59635c] transition hover:-translate-x-0.5 hover:border-[#aabd9f] hover:bg-[#eef2e9]"
          >
            ← Back to home
          </Link>

          <div className="mt-10 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[3px] text-[#8a9a82]">
              Explore homes
            </p>

            <h1 className="mt-3 font-serif text-5xl leading-tight tracking-[-2px] text-[#26313f] sm:text-6xl">
              Find a place that feels like home.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-[#737a73]">
              Browse beautiful rental homes across Karachi, Lahore and
              Islamabad.
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            className="mt-10 rounded-[28px] border border-[#e0d8cc] bg-[#fffdf8] p-4 shadow-[0_15px_40px_rgba(38,49,63,0.06)]"
          >
            <div className="grid gap-3 lg:grid-cols-[1.2fr_1fr_1fr_auto]">

              {/* LOCATION */}
              <div className="rounded-2xl bg-[#f8f4ec] px-5 py-4">
                <label className="block text-[10px] font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
                  Location
                </label>

                <input
                  type="text"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  placeholder="Karachi, Lahore..."
                  className="mt-2 w-full bg-transparent text-sm text-[#26313f] outline-none placeholder:text-[#9a9d96]"
                />
              </div>

              {/* PROPERTY TYPE */}
              <div className="rounded-2xl bg-[#f8f4ec] px-5 py-4">
                <label className="block text-[10px] font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
                  Property type
                </label>

                <CustomSelect
                  value={propertyType}
                  onChange={setPropertyType}
                  options={[
                    {
                      value: "All properties",
                      label: "All properties",
                    },
                    {
                      value: "Apartment",
                      label: "Apartment",
                    },
                    {
                      value: "House",
                      label: "House",
                    },
                    {
                      value: "Villa",
                      label: "Villa",
                    },
                  ]}
                />
              </div>

              {/* BUDGET */}
              <div className="rounded-2xl bg-[#f8f4ec] px-5 py-4">
                <label className="block text-[10px] font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
                  Budget
                </label>

                <CustomSelect
                  value={budget}
                  onChange={setBudget}
                  options={[
                    {
                      value: "Any budget",
                      label: "Any budget",
                    },
                    {
                      value: "Under Rs. 50,000",
                      label: "Under Rs. 50,000",
                    },
                    {
                      value: "Rs. 50,000 – 100,000",
                      label: "Rs. 50,000 – 100,000",
                    },
                    {
                      value: "Rs. 100,000 – 200,000",
                      label: "Rs. 100,000 – 200,000",
                    },
                    {
                      value: "Rs. 200,000+",
                      label: "Rs. 200,000+",
                    },
                  ]}
                />
              </div>

              <button
                type="submit"
                className="rounded-2xl bg-[#26313f] px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#30483a]"
              >
                Search →
              </button>
            </div>
          </form>

          <div className="mt-10 flex flex-col gap-4 border-b border-[#ded6ca] pb-5 sm:flex-row sm:items-center sm:justify-between">

            <p className="text-sm text-[#737a73]">
              {loading
                ? "Loading properties..."
                : `${filteredProperties.length} ${
                    filteredProperties.length === 1
                      ? "property"
                      : "properties"
                  } found`}
            </p>

            <div className="flex flex-wrap items-center gap-3">

              {/* SORT */}
              <div className="w-[180px]">
                <CustomSelect
                  value={sort}
                  onChange={setSort}
                  options={[
                    {
                      value: "Newest first",
                      label: "Newest first",
                    },
                    {
                      value: "Low to high",
                      label: "Low to high",
                    },
                    {
                      value: "High to low",
                      label: "High to low",
                    },
                    {
                      value: "Most spacious",
                      label: "Most spacious",
                    },
                  ]}
                />
              </div>

              {(location ||
                propertyType !== "All properties" ||
                budget !== "Any budget") && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-full border border-[#d8d0c4] bg-[#fffdf8] px-4 py-2.5 text-xs font-semibold text-[#59635c] transition hover:border-[#efa3aa] hover:text-[#30483a]"
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {loading ? (
            <div className="mt-12 rounded-[30px] border border-[#e0d8cc] bg-[#fffdf8] px-6 py-20 text-center">
              <p className="text-sm text-[#737a73]">
                Loading beautiful homes...
              </p>
            </div>
          ) : filteredProperties.length > 0 ? (
            <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {filteredProperties.map((property) => (
                <div key={property._id}>
                  <PropertyCard
                    property={{
                      ...property,
                      id: property._id,
                    }}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-[30px] border border-[#e0d8cc] bg-[#fffdf8] px-6 py-20 text-center">
              <p className="text-xs font-semibold uppercase tracking-[2px] text-[#8a9a82]">
                No homes found
              </p>

              <h2 className="mt-3 font-serif text-4xl text-[#26313f]">
                Try different filters.
              </h2>

              <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[#737a73]">
                We couldn't find a property matching your current search.
                Try another city, property type or budget.
              </p>

              <button
                type="button"
                onClick={handleReset}
                className="mt-7 rounded-full bg-[#26313f] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#30483a]"
              >
                Clear filters
              </button>
            </div>
          )}

        </div>
      </section>

      <Footer />
    </main>
  );
}
