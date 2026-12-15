"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import RentalRequestModal from "@/components/properties/RentalRequestModal";

export default function PropertyDetail({ property }) {
  const router = useRouter();

  const [showRequest, setShowRequest] = useState(false);

  const gallery = property.gallery || [property.image];
  const [activeImage, setActiveImage] = useState(0);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    setDeleteError("");

    try {
      const response = await fetch(
        `https://rentease-production-327d42b2.up.railway.app/api/properties/${property._id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete property.");
      }

      router.push("/properties");
    } catch (error) {
      console.error(error);
      setDeleteError(
        "Property could not be deleted. Please try again."
      );
      setDeleting(false);
    }
  };

  return (
    <>
      <main className="min-h-screen bg-[#f8f4ec]">
        <section className="px-6 pb-16 pt-8 lg:px-10 lg:pb-24 lg:pt-10">
          <div className="mx-auto max-w-7xl">
            <Link
              href="/properties"
              className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-[#59635c] transition hover:text-[#efa3aa]"
            >
              ← Back to properties
            </Link>

            {/* PROPERTY GALLERY */}
            <div>
              {/* TOP: BIG IMAGE + 2 RIGHT IMAGES */}
              <div className="grid gap-3 lg:grid-cols-[1.65fr_1fr]">
                {/* BIG MAIN IMAGE */}
                <button
                  type="button"
                  onClick={() => setActiveImage(0)}
                  className="relative h-[480px] overflow-hidden rounded-[30px] bg-[#e8dfd1] text-left sm:h-[560px] lg:h-[580px]"
                >
                  <img
                    key={gallery[activeImage]}
                    src={gallery[activeImage]}
                    alt={property.name}
                    className="h-full w-full object-cover animate-[galleryFade_0.5s_ease-out]"
                  />

                  <div className="absolute left-6 top-6 rounded-full bg-[#fffdf8]/90 px-4 py-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#30483a] backdrop-blur-md">
                    {property.type}
                  </div>

                  <div className="absolute bottom-6 right-6 rounded-full bg-[#26313f]/75 px-4 py-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-white backdrop-blur-md">
                    {activeImage + 1} / 6
                  </div>
                </button>

                {/* RIGHT: IMAGE 2 + IMAGE 3 */}
                <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
                  {[1, 2].map((index) => (
                    <button
                      key={`gallery-${index}`}
                      type="button"
                      onClick={() => setActiveImage(index)}
                      className={`group relative h-[230px] overflow-hidden rounded-[30px] text-left transition duration-500 sm:h-[275px] lg:h-[283px] ${
                        activeImage === index
                          ? "ring-2 ring-[#efa3aa] ring-offset-2 ring-offset-[#f8f4ec]"
                          : "opacity-90 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={gallery[index]}
                        alt={`${property.name} view ${index + 1}`}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]"
                      />

                      <div className="absolute inset-0 bg-[#17201d]/10 transition group-hover:bg-transparent"></div>

                      {activeImage === index && (
                        <div className="absolute bottom-4 left-4 rounded-full bg-[#fffdf8]/90 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[1.2px] text-[#30483a] backdrop-blur-md">
                          Viewing
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* BOTTOM: EXACTLY 3 IMAGES IN ONE ROW */}
              <div className="mt-3 grid grid-cols-3 gap-3">
                {[3, 4, 5].map((index) => (
                  <button
                    key={`gallery-${index}`}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    className={`group relative h-24 overflow-hidden rounded-[20px] transition duration-300 sm:h-32 ${
                      activeImage === index
                        ? "ring-2 ring-[#efa3aa] ring-offset-2 ring-offset-[#f8f4ec]"
                        : "opacity-90 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={gallery[index]}
                      alt={`${property.name} view ${index + 1}`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-[#17201d]/5"></div>
                  </button>
                ))}
              </div>
            </div>

            {/* PROPERTY INFORMATION */}
            <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_350px]">
              <div>
                <div className="flex flex-col justify-between gap-6 border-b border-[#e1d9cd] pb-8 sm:flex-row sm:items-end">
                  <div>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-[#8a9a82]">
                      {property.city}
                    </p>

                    <h1 className="font-serif text-5xl leading-none tracking-[-2px] text-[#26313f] sm:text-6xl">
                      {property.name}
                    </h1>

                    <p className="mt-4 text-sm text-[#7a8178]">
                      {property.location}
                    </p>
                  </div>

                  <div>
                    <p className="text-2xl font-semibold text-[#26313f]">
                      Rs. {property.price.toLocaleString()}
                    </p>

                    <p className="mt-1 text-[10px] uppercase tracking-[1.5px] text-[#9a9d96]">
                      Per month
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 border-b border-[#e1d9cd] py-7">
                  <div>
                    <p className="text-[10px] uppercase tracking-[1.5px] text-[#9a9d96]">
                      Bedrooms
                    </p>

                    <p className="mt-2 font-serif text-2xl text-[#26313f]">
                      {property.beds}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-[1.5px] text-[#9a9d96]">
                      Bathrooms
                    </p>

                    <p className="mt-2 font-serif text-2xl text-[#26313f]">
                      {property.baths}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-[1.5px] text-[#9a9d96]">
                      Area
                    </p>

                    <p className="mt-2 font-serif text-2xl text-[#26313f]">
                      {property.area.toLocaleString()}
                      <span className="ml-1 text-sm">sqft</span>
                    </p>
                  </div>
                </div>

                <div className="pt-9">
                  <p className="text-xs font-semibold uppercase tracking-[3px] text-[#8a9a82]">
                    About this property
                  </p>

                  <p className="mt-5 max-w-3xl text-base leading-8 text-[#697169]">
                    {property.description ||
                      `${property.name} is a beautiful ${property.type.toLowerCase()} located in ${property.location}. Designed for comfortable everyday living, this property offers generous space, practical rooms and a welcoming atmosphere in one of ${property.city}'s sought-after areas.`}
                  </p>
                </div>

                <div className="mt-10">
                  <p className="text-xs font-semibold uppercase tracking-[3px] text-[#8a9a82]">
                    Amenities
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {[
                      "Secure parking",
                      "24/7 security",
                      "Spacious rooms",
                      "Modern kitchen",
                      "Natural light",
                      "Prime location",
                    ].map((amenity) => (
                      <div
                        key={amenity}
                        className="rounded-[18px] border border-[#e1d9cd] bg-[#fffdf8] px-5 py-4 text-sm text-[#59635c]"
                      >
                        ✓ {amenity}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* RENT SIDEBAR */}
              <aside className="h-fit rounded-[28px] border border-[#e1d9cd] bg-[#fffdf8] p-7 shadow-[0_12px_35px_rgba(38,49,63,0.06)] lg:sticky lg:top-28">
                <p className="text-xs font-semibold uppercase tracking-[2px] text-[#8a9a82]">
                  Interested?
                </p>

                <h2 className="mt-3 font-serif text-3xl text-[#26313f]">
                  Make this home yours.
                </h2>

                <div className="my-6 h-px bg-[#e8e1d7]"></div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#7a8178]">
                    Monthly rent
                  </span>

                  <span className="font-semibold text-[#26313f]">
                    Rs. {property.price.toLocaleString()}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowRequest(true)}
                  className="mt-7 w-full rounded-full bg-[#26313f] px-6 py-4 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#30483a] hover:shadow-lg"
                >
                  Request to Rent
                </button>

                <p className="mt-4 text-center text-[11px] leading-5 text-[#9a9d96]">
                  You can contact the property team to check availability and
                  arrange a visit.
                </p>
              </aside>

              {/* DELETE PROPERTY */}
              <div className="mt-10 flex items-center justify-between gap-4 lg:mt-0">
                <button
                  type="button"
                  onClick={() => {
                    setDeleteError("");
                    setShowDeleteModal(true);
                  }}
                  className="rounded-full border border-[#e7bfc3] bg-[#fff7f7] px-6 py-3 text-sm font-medium text-[#a45c63] transition hover:border-[#d99ca2] hover:bg-[#f9e7e8]"
                >
                  Delete Property
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {showRequest && (
        <RentalRequestModal
          property={property}
          onClose={() => setShowRequest(false)}
        />
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#26313f]/50 px-6 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[30px] border border-[#e3ddd3] bg-[#fffdf8] p-8 text-center shadow-[0_30px_80px_rgba(38,49,63,0.25)]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#f9e7e8] text-xl text-[#a45c63]">
              !
            </div>

            <h2 className="mt-5 font-serif text-3xl text-[#26313f]">
              Delete this property?
            </h2>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#737a73]">
              This action will permanently remove{" "}
              <span className="font-semibold text-[#26313f]">
                {property.name}
              </span>{" "}
              from RentEase.
            </p>

            {deleteError && (
              <div className="mt-5 rounded-2xl border border-[#f1c9cc] bg-[#fdf0f1] px-4 py-3 text-sm text-[#9b555b]">
                {deleteError}
              </div>
            )}

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setDeleteError("");
                  setShowDeleteModal(false);
                }}
                disabled={deleting}
                className="flex-1 rounded-full border border-[#d9d0c3] px-5 py-3 text-sm font-medium text-[#26313f] transition hover:bg-[#eef2e9] disabled:cursor-not-allowed disabled:opacity-60"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 rounded-full bg-[#a45c63] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#8f4f56] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deleting ? "Deleting..." : "Delete Property"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}