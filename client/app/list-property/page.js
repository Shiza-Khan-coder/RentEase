"use client";

import Link from "next/link";
import { useState } from "react";

const inputClass =
  "mt-2 w-full rounded-2xl border border-[#ddd5c9] bg-[#fffdf8] px-4 py-3.5 text-sm text-[#26313f] outline-none transition placeholder:text-[#a3a59f] focus:border-[#8a9a82] focus:ring-4 focus:ring-[#eef2e9]";

function CustomSelect({
  value,
  onChange,
  options,
  placeholder = "Select",
  required = false,
}) {
  const [open, setOpen] = useState(false);

  function handleSelect(option) {
    onChange(option.value);
    setOpen(false);
  }

  const selectedOption = options.find((option) => option.value === value);

  return (
    <div className="relative mt-2">
      {required && (
        <input
          tabIndex={-1}
          required={!value}
          value={value}
          onChange={() => {}}
          className="pointer-events-none absolute h-0 w-0 opacity-0"
          aria-hidden="true"
        />
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`flex w-full items-center justify-between rounded-2xl border bg-[#fffdf8] px-4 py-3.5 text-left text-sm outline-none transition ${
          open
            ? "border-[#8a9a82] ring-4 ring-[#eef2e9]"
            : "border-[#ddd5c9]"
        }`}
      >
        <span
          className={
            selectedOption
              ? "text-[#26313f]"
              : "text-[#a3a59f]"
          }
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>

        <span
          className={`flex h-7 w-7 items-center justify-center rounded-full bg-[#eef2e9] text-xs text-[#59635c] transition duration-300 ${
            open ? "rotate-180" : ""
          }`}
        >
          ↓
        </span>
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border border-[#ddd5c9] bg-[#fffdf8] p-1.5 shadow-[0_18px_45px_rgba(38,49,63,0.14)]">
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

function compressImage(file) {
  return new Promise((resolve, reject) => {
    if (file.size > 10 * 1024 * 1024) {
      reject(new Error(`${file.name} is larger than 10MB.`));
      return;
    }

    const reader = new FileReader();

    reader.onload = (event) => {
      const image = new Image();

      image.onload = () => {
        const maxWidth = 1400;
        const scale = Math.min(1, maxWidth / image.width);

        const canvas = document.createElement("canvas");

        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);

        const context = canvas.getContext("2d");

        context.drawImage(
          image,
          0,
          0,
          canvas.width,
          canvas.height
        );

        const compressed = canvas.toDataURL("image/jpeg", 0.75);

        resolve(compressed);
      };

      image.onerror = () => {
        reject(new Error(`Could not process ${file.name}.`));
      };

      image.src = event.target.result;
    };

    reader.onerror = () => {
      reject(new Error(`Could not read ${file.name}.`));
    };

    reader.readAsDataURL(file);
  });
}

export default function ListPropertyPage() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [photos, setPhotos] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    city: "",
    type: "",
    location: "",
    price: "",
    area: "",
    beds: "",
    baths: "",
    description: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handlePhotoChange(event) {
    const selectedFiles = Array.from(event.target.files || []);

    setError("");

    if (selectedFiles.length > 6) {
      setError("You can upload up to 6 photos.");
    }

    setPhotos(selectedFiles.slice(0, 6));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      let gallery = [];

      if (photos.length > 0) {
        gallery = await Promise.all(
          photos.map((photo) => compressImage(photo))
        );
      } else {
        gallery = [
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
        ];
      }

      const response = await fetch(
        "https://rentease-production-327d42b2.up.railway.app/api/properties",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            city: formData.city,
            type: formData.type,
            location: formData.location,
            price: Number(formData.price),
            area: Number(formData.area),
            beds: Number(formData.beds),
            baths: Number(formData.baths),
            description: formData.description,
            image: gallery[0],
            gallery,
            featured: false,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit property");
      }

      setSubmitted(true);
    } catch (error) {
      console.error(error);
      setError(
        error.message || "Something went wrong. Please try again."
      );
    }
  }

  return (
    <main className="min-h-screen bg-[#f8f4ec]">
      <section className="px-6 pb-20 pt-12 lg:px-10">
        <div className="mx-auto max-w-6xl">

          <Link
            href="/"
            className="inline-flex items-center rounded-full border border-[#d8d0c4] bg-[#fffdf8] px-4 py-2 text-sm font-medium text-[#59635c] transition hover:-translate-x-0.5 hover:border-[#aabd9f] hover:bg-[#eef2e9]"
          >
            ← Back to home
          </Link>

          <div className="mt-12 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">

            {/* LEFT */}
            <div className="lg:sticky lg:top-8">
              <p className="text-xs font-semibold uppercase tracking-[3px] text-[#8a9a82]">
                List your property
              </p>

              <h1 className="mt-3 font-serif text-5xl leading-tight tracking-[-2px] text-[#26313f] sm:text-6xl">
                Let your property find its next home.
              </h1>

              <p className="mt-6 max-w-md text-base leading-7 text-[#737a73]">
                Share the details of your property and connect with renters
                looking for a place just like yours.
              </p>

              <div className="mt-10 overflow-hidden rounded-[30px]">
                <img
                  src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85"
                  alt="Beautiful rental property"
                  className="h-[390px] w-full object-cover"
                />
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {["Simple listing", "Reach renters", "Easy to manage"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[#eef2e9] px-4 py-2 text-xs font-medium text-[#59635c]"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* FORM */}
            <div className="rounded-[32px] border border-[#e1d9cd] bg-[#fffdf8] p-7 shadow-[0_15px_45px_rgba(38,49,63,0.06)] sm:p-9">

              {!submitted ? (
                <>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[2px] text-[#8a9a82]">
                      Property details
                    </p>

                    <h2 className="mt-2 font-serif text-3xl text-[#26313f]">
                      Tell us about your property.
                    </h2>
                  </div>

                  <form onSubmit={handleSubmit} className="mt-8 space-y-6">

                    <div>
                      <label className="text-sm font-medium text-[#59635c]">
                        Property title
                      </label>

                      <input
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        type="text"
                        placeholder="e.g. Modern 3-Bedroom Apartment"
                        className={inputClass}
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">

                      <div>
                        <label className="text-sm font-medium text-[#59635c]">
                          City
                        </label>

                        <CustomSelect
                          required
                          value={formData.city}
                          onChange={(value) =>
                            setFormData((previous) => ({
                              ...previous,
                              city: value,
                            }))
                          }
                          placeholder="Select city"
                          options={[
                            {
                              value: "Karachi",
                              label: "Karachi",
                            },
                            {
                              value: "Lahore",
                              label: "Lahore",
                            },
                            {
                              value: "Islamabad",
                              label: "Islamabad",
                            },
                          ]}
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-[#59635c]">
                          Property type
                        </label>

                        <CustomSelect
                          required
                          value={formData.type}
                          onChange={(value) =>
                            setFormData((previous) => ({
                              ...previous,
                              type: value,
                            }))
                          }
                          placeholder="Select type"
                          options={[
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

                    </div>

                    <div>
                      <label className="text-sm font-medium text-[#59635c]">
                        Location / Area
                      </label>

                      <input
                        required
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        type="text"
                        placeholder="e.g. DHA Phase 6"
                        className={inputClass}
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">

                      <div>
                        <label className="text-sm font-medium text-[#59635c]">
                          Monthly rent
                        </label>

                        <input
                          required
                          name="price"
                          value={formData.price}
                          onChange={handleChange}
                          type="number"
                          placeholder="150000"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-[#59635c]">
                          Area (sqft)
                        </label>

                        <input
                          required
                          name="area"
                          value={formData.area}
                          onChange={handleChange}
                          type="number"
                          placeholder="1800"
                          className={inputClass}
                        />
                      </div>

                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">

                      <div>
                        <label className="text-sm font-medium text-[#59635c]">
                          Bedrooms
                        </label>

                        <CustomSelect
                          required
                          value={formData.beds}
                          onChange={(value) =>
                            setFormData((previous) => ({
                              ...previous,
                              beds: value,
                            }))
                          }
                          placeholder="Select"
                          options={[
                            { value: "1", label: "1" },
                            { value: "2", label: "2" },
                            { value: "3", label: "3" },
                            { value: "4", label: "4" },
                            { value: "5", label: "5+" },
                          ]}
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-[#59635c]">
                          Bathrooms
                        </label>

                        <CustomSelect
                          required
                          value={formData.baths}
                          onChange={(value) =>
                            setFormData((previous) => ({
                              ...previous,
                              baths: value,
                            }))
                          }
                          placeholder="Select"
                          options={[
                            { value: "1", label: "1" },
                            { value: "2", label: "2" },
                            { value: "3", label: "3" },
                            { value: "4", label: "4" },
                            { value: "5", label: "5+" },
                          ]}
                        />
                      </div>

                    </div>

                    <div>
                      <label className="text-sm font-medium text-[#59635c]">
                        Property description
                      </label>

                      <textarea
                        required
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="5"
                        placeholder="Tell renters what makes this property special..."
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-[#59635c]">
                        Property photos
                      </label>

                      <div className="mt-2 rounded-2xl border-2 border-dashed border-[#d8d0c4] bg-[#f8f4ec] px-6 py-9 text-center transition hover:border-[#aabd9f]">

                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#eef2e9] text-xl text-[#59635c]">
                          +
                        </div>

                        <p className="mt-3 text-sm font-medium text-[#59635c]">
                          Add property photos
                        </p>

                        <p className="mt-1 text-xs text-[#9a9d96]">
                          Upload up to 6 images of your property
                        </p>

                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handlePhotoChange}
                          className="mx-auto mt-4 block max-w-full text-xs text-[#737a73]"
                        />

                        {photos.length > 0 && (
                          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                            {photos.map((photo, index) => (
                              <div
                                key={`${photo.name}-${index}`}
                                className="relative overflow-hidden rounded-2xl border border-[#ddd5c9] bg-[#fffdf8]"
                              >
                                <img
                                  src={URL.createObjectURL(photo)}
                                  alt={`Property photo ${index + 1}`}
                                  className="h-28 w-full object-cover"
                                />

                                <div className="absolute bottom-2 left-2 rounded-full bg-[#26313f]/75 px-2.5 py-1 text-[9px] font-semibold text-white backdrop-blur-sm">
                                  {index + 1}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {photos.length > 0 && (
                          <p className="mt-4 text-xs font-medium text-[#8a9a82]">
                            {photos.length} of 6 photos selected
                          </p>
                        )}
                      </div>
                    </div>

                    {error && (
                      <p className="rounded-2xl bg-[#f9e7e8] px-4 py-3 text-sm text-[#a34f57]">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#26313f] px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#30483a]"
                    >
                      Submit property →
                    </button>

                    <p className="text-center text-xs leading-5 text-[#9a9d96]">
                      Your listing will be reviewed before appearing on
                      RentEase.
                    </p>
                  </form>
                </>
              ) : (
                <div className="flex min-h-[650px] flex-col items-center justify-center text-center">

                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#eef2e9] text-3xl text-[#30483a]">
                    ✓
                  </div>

                  <p className="mt-7 text-xs font-semibold uppercase tracking-[2px] text-[#8a9a82]">
                    Listing received
                  </p>

                  <h2 className="mt-3 font-serif text-4xl leading-tight text-[#26313f]">
                    Your property is on its way.
                  </h2>

                  <p className="mt-5 max-w-md text-sm leading-7 text-[#737a73]">
                    Thanks for listing with RentEase. Your property details
                    have been submitted for review.
                  </p>

                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Link
                      href="/properties"
                      className="rounded-full bg-[#26313f] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#30483a]"
                    >
                      Browse properties
                    </Link>

                    <Link
                      href="/"
                      className="rounded-full border border-[#d8d0c4] bg-[#f8f4ec] px-6 py-3.5 text-sm font-semibold text-[#59635c] transition hover:bg-[#eef2e9]"
                    >
                      Back home
                    </Link>
                  </div>

                </div>
              )}

            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
