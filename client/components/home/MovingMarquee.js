const locations = [
  "KARACHI",
  "LAHORE",
  "ISLAMABAD",
  "DHA",
  "GULBERG",
  "F-7",
  "CLIFTON",
  "BAHRIA TOWN",
];

const propertyTypes = [
  "APARTMENTS",
  "VILLAS",
  "HOUSES",
  "STUDIOS",
  "FAMILY HOMES",
  "MODERN SPACES",
];

export default function MovingMarquee() {
  return (
    <section className="overflow-hidden border-y border-[#e3ddd3] bg-[#fffdf8] py-5">
      <div className="marquee-row flex w-max items-center">
        {[...locations, ...locations].map((item, index) => (
          <div key={index} className="flex items-center">
            <span className="px-6 font-serif text-xl tracking-[1px] text-[#26313f] sm:px-8 sm:text-2xl">
              {item}
            </span>

            <span className="text-sm text-[#efa3aa]">✦</span>
          </div>
        ))}
      </div>

      <div className="marquee-row-reverse mt-3 flex w-max items-center">
        {[...propertyTypes, ...propertyTypes].map((item, index) => (
          <div key={index} className="flex items-center">
            <span className="px-6 text-[10px] font-semibold tracking-[3px] text-[#8a9a82] sm:px-8 sm:text-xs">
              {item}
            </span>

            <span className="text-xs text-[#d8d0c4]">·</span>
          </div>
        ))}
      </div>
    </section>
  );
}
