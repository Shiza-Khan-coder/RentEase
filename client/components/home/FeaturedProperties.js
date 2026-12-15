import Link from "next/link";
import properties from "@/data/properties";
import PropertyCard from "@/components/properties/PropertyCard";

export default function FeaturedProperties() {
  const featuredProperties = properties
    .filter((property) => property.featured)
    .slice(0, 3);

  return (
    <section className="relative overflow-hidden bg-[#f4eada] px-6 py-20 lg:px-10 lg:py-28">
      <div className="pointer-events-none absolute right-[-120px] top-[-100px] h-[300px] w-[300px] rounded-full bg-[#eef2e9] opacity-60 blur-3xl"></div>

      <div className="pointer-events-none absolute bottom-[-140px] left-[-100px] h-[280px] w-[280px] rounded-full bg-[#f9e7e8] opacity-50 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl">
        <div className="pointer-events-none absolute -right-8 top-[-40px] select-none font-serif text-[190px] font-bold leading-none tracking-[-10px] text-[#26313f]/[0.045] sm:text-[260px] lg:text-[340px]">
     FEATUR
</div>

        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="text-[10px] font-bold tracking-[2px] text-[#26313f]">
                01
              </span>

              <span className="h-px w-8 bg-[#c9c1b5]"></span>

              <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#8a9a82]">
                Featured homes
              </p>
            </div>

            <h2 className="font-serif text-4xl tracking-[-1.5px] text-[#26313f] sm:text-5xl">
              Featured properties
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-[#737a73]">
              Explore beautiful spaces selected for comfort, style and
              everyday living.
            </p>
          </div>

          <Link
            href="/properties"
            className="group flex items-center gap-2 self-start rounded-full border border-[#d8d0c4] bg-[#fffdf8] px-5 py-3 text-sm font-semibold text-[#26313f] transition duration-300 hover:-translate-y-0.5 hover:border-[#aabd9f] hover:bg-[#eef2e9] md:self-auto"
          >
            View all properties
            <span className="transition duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {featuredProperties.map((property, index) => (
            <div
              key={property.id}
              className="transition duration-500 hover:-translate-y-1"
              style={{
                transitionDelay: `${index * 80}ms`,
              }}
            >
              <PropertyCard property={property} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}