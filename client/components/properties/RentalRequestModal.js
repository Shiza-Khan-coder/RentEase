"use client";

import { useState } from "react";

export default function RentalRequestModal({
  property,
  onClose,
}) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#17201d]/50 px-5 py-8 backdrop-blur-sm">
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[30px] bg-[#fffdf8] p-7 shadow-2xl sm:p-9">

        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#f3eee5] text-lg text-[#26313f] transition hover:bg-[#f2c1c5]"
          aria-label="Close"
        >
          ×
        </button>

        {!submitted ? (
          <>
            <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#8a9a82]">
              Rental request
            </p>

            <h2 className="mt-3 pr-10 font-serif text-4xl tracking-[-1px] text-[#26313f]">
              Make {property.name} yours.
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#7a8178]">
              Send your details and the property team will get back to you
              about availability and viewing.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-[#697169]">
                  Full name
                </label>

                <input
                  required
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-[16px] border border-[#e1d9cd] bg-[#f8f4ec] px-4 py-3.5 text-sm text-[#26313f] outline-none transition focus:border-[#aabd9f] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-[#697169]">
                  Phone number
                </label>

                <input
                  required
                  type="tel"
                  placeholder="03XX XXXXXXX"
                  className="w-full rounded-[16px] border border-[#e1d9cd] bg-[#f8f4ec] px-4 py-3.5 text-sm text-[#26313f] outline-none transition focus:border-[#aabd9f] focus:bg-white"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-[#697169]">
                    Move-in date
                  </label>

                  <input
                    required
                    type="date"
                    className="w-full rounded-[16px] border border-[#e1d9cd] bg-[#f8f4ec] px-4 py-3.5 text-sm text-[#26313f] outline-none transition focus:border-[#aabd9f] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-[#697169]">
                    Duration
                  </label>

                  <select
                    required
                    defaultValue=""
                    className="w-full rounded-[16px] border border-[#e1d9cd] bg-[#f8f4ec] px-4 py-3.5 text-sm text-[#26313f] outline-none transition focus:border-[#aabd9f] focus:bg-white"
                  >
                    <option value="" disabled>
                      Select
                    </option>
                    <option>6 months</option>
                    <option>1 year</option>
                    <option>2 years</option>
                  </select>
                </div>

              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[1px] text-[#697169]">
                  Message
                </label>

                <textarea
                  rows="3"
                  placeholder="Tell us anything you'd like to know..."
                  className="w-full resize-none rounded-[16px] border border-[#e1d9cd] bg-[#f8f4ec] px-4 py-3.5 text-sm text-[#26313f] outline-none transition focus:border-[#aabd9f] focus:bg-white"
                ></textarea>
              </div>

              <div className="rounded-[16px] bg-[#eef2e9] px-4 py-3 text-sm text-[#59635c]">
                Monthly rent:{" "}
                <span className="font-semibold text-[#26313f]">
                  Rs. {property.price.toLocaleString()}
                </span>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#26313f] px-6 py-4 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#30483a] hover:shadow-lg"
              >
                Send Rental Request →
              </button>

            </form>
          </>
        ) : (
          <div className="py-12 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#eef2e9] text-2xl text-[#30483a]">
              ✓
            </div>

            <h2 className="mt-6 font-serif text-4xl text-[#26313f]">
              Request sent!
            </h2>

            <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-[#7a8178]">
              Your request for {property.name} has been received. The
              property team will contact you soon.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-7 rounded-full bg-[#26313f] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#30483a]"
            >
              Done
            </button>

          </div>
        )}

      </div>
    </div>
  );
}