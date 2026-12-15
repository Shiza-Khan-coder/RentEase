import Link from "next/link";

const values = [
  {
    number: "01",
    title: "Beautifully simple",
    text: "We keep the rental experience clear, calm and easy to explore.",
  },
  {
    number: "02",
    title: "Made for renters",
    text: "Find homes by location, property type and budget without the usual hassle.",
  },
  {
    number: "03",
    title: "A better experience",
    text: "From discovering a property to requesting a rental, every step feels effortless.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f8f4ec]">
      <section className="px-6 pb-20 pt-12 lg:px-10 lg:pb-24">
        <div className="mx-auto max-w-7xl">

          <Link
            href="/"
            className="inline-flex items-center rounded-full border border-[#d8d0c4] bg-[#fffdf8] px-4 py-2 text-sm font-medium text-[#59635c] transition hover:-translate-x-0.5 hover:border-[#aabd9f] hover:bg-[#eef2e9]"
          >
            ← Back to home
          </Link>

          {/* HERO */}
          <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">

            <div>
              <p className="text-xs font-semibold uppercase tracking-[3px] text-[#8a9a82]">
                About RentEase
              </p>

              <h1 className="mt-3 max-w-2xl font-serif text-5xl leading-tight tracking-[-2px] text-[#26313f] sm:text-6xl">
                Renting should feel like finding home.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-[#737a73]">
                RentEase is a modern property rental platform designed to
                make finding a home feel simpler, calmer and more personal.
              </p>

              <p className="mt-4 max-w-xl text-base leading-7 text-[#737a73]">
                Whether you are looking for an apartment in Karachi, a house
                in Lahore or a villa in Islamabad, RentEase helps you explore
                properties that fit your lifestyle and budget.
              </p>
            </div>

            <div className="relative h-[450px] overflow-hidden rounded-[32px]">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
                alt="Beautiful modern home"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#17201d]/50 via-transparent to-transparent"></div>

              <div className="absolute bottom-7 left-7 right-7">
                <div className="rounded-[24px] bg-[#fffdf8]/90 p-6 backdrop-blur-md">
                  <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#8a9a82]">
                    Our philosophy
                  </p>

                  <p className="mt-2 font-serif text-2xl text-[#26313f]">
                    Find. Rent. Live better.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* VALUES */}
          <section className="mt-20">

            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[3px] text-[#8a9a82]">
                What we believe
              </p>

              <h2 className="mt-3 font-serif text-4xl leading-tight tracking-[-1px] text-[#26313f] sm:text-5xl">
                A better way to find your next place.
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {values.map((value) => (
                <article
                  key={value.number}
                  className="rounded-[28px] border border-[#e1d9cd] bg-[#fffdf8] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(38,49,63,0.06)]"
                >
                  <p className="text-sm font-semibold text-[#efa3aa]">
                    {value.number}
                  </p>

                  <h3 className="mt-8 font-serif text-2xl text-[#26313f]">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#737a73]">
                    {value.text}
                  </p>
                </article>
              ))}
            </div>

          </section>

          {/* CTA */}
          <section className="mt-20 overflow-hidden rounded-[32px] bg-[#30483a] px-7 py-14 text-center sm:px-12">
            <p className="text-xs font-semibold uppercase tracking-[3px] text-[#cbd8c5]">
              Your next chapter
            </p>

            <h2 className="mx-auto mt-3 max-w-2xl font-serif text-4xl leading-tight text-white sm:text-5xl">
              Your next home could be here.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#d7dfd4]">
              Explore beautiful rental properties and find a space that feels
              right for you.
            </p>

            <Link
              href="/properties"
              className="mt-8 inline-flex rounded-full bg-[#fffdf8] px-7 py-3.5 text-sm font-semibold text-[#30483a] transition hover:-translate-y-0.5 hover:bg-[#f8f4ec]"
            >
              Explore properties →
            </Link>
          </section>

        </div>
      </section>
    </main>
  );
}