"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-[#f8f4ec] px-6 py-8 lg:px-10">
      <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-6xl items-center">

        <div className="grid w-full overflow-hidden rounded-[34px] bg-[#fffdf8] shadow-[0_20px_60px_rgba(38,49,63,0.08)] lg:grid-cols-2">

          {/* LEFT */}
          <div className="relative hidden min-h-[700px] overflow-hidden lg:block">
            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85"
              alt="Beautiful modern home"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#17201d]/75 via-[#17201d]/10 to-[#17201d]/20"></div>

            <div className="absolute left-8 top-8">
              <Link
                href="/"
                className="font-serif text-3xl tracking-[-1px] text-white"
              >
                Rent<span className="text-[#efa3aa]">Ease</span>
              </Link>
            </div>

            <div className="absolute bottom-9 left-9 right-9">
              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#dce6d8]">
                Find • Rent • Live better
              </p>

              <h2 className="mt-3 max-w-md font-serif text-4xl leading-tight text-white">
                Welcome back to a place that feels like home.
              </h2>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex min-h-[700px] flex-col justify-center px-7 py-12 sm:px-12 lg:px-14">

            <div className="mb-10 lg:hidden">
              <Link
                href="/"
                className="font-serif text-3xl tracking-[-1px] text-[#26313f]"
              >
                Rent<span className="text-[#efa3aa]">Ease</span>
              </Link>
            </div>

            <div>
              <Link
                href="/"
                className="inline-flex items-center text-xs font-semibold uppercase tracking-[1.5px] text-[#8a9a82] transition hover:text-[#30483a]"
              >
                ← Back to home
              </Link>

              <p className="mt-10 text-xs font-semibold uppercase tracking-[3px] text-[#8a9a82]">
                Welcome back
              </p>

              <h1 className="mt-3 font-serif text-5xl leading-tight tracking-[-1.5px] text-[#26313f]">
                Sign in to RentEase.
              </h1>

              <p className="mt-4 text-sm leading-6 text-[#737a73]">
                Access your saved properties and manage your rental journey.
              </p>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="mt-9 space-y-5">

                <div>
                  <label className="text-sm font-medium text-[#59635c]">
                    Email address
                  </label>

                  <input
                    required
                    type="email"
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-2xl border border-[#ddd5c9] bg-[#fdfbf7] px-4 py-3.5 text-sm text-[#26313f] outline-none transition placeholder:text-[#a3a59f] focus:border-[#8a9a82] focus:ring-4 focus:ring-[#eef2e9]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-[#59635c]">
                      Password
                    </label>

                    <button
                      type="button"
                      className="text-xs font-medium text-[#8a9a82] transition hover:text-[#30483a]"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <div className="relative mt-2">
                    <input
                      required
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      className="w-full rounded-2xl border border-[#ddd5c9] bg-[#fdfbf7] px-4 py-3.5 pr-20 text-sm text-[#26313f] outline-none transition placeholder:text-[#a3a59f] focus:border-[#8a9a82] focus:ring-4 focus:ring-[#eef2e9]"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#737a73] transition hover:text-[#30483a]"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                <label className="flex items-center gap-3 pt-1 text-sm text-[#737a73]">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-[#cfc7bb] accent-[#30483a]"
                  />
                  Remember me
                </label>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#26313f] px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#30483a]"
                >
                  Sign in →
                </button>

                <div className="flex items-center gap-4 py-2">
                  <div className="h-px flex-1 bg-[#e5ddd2]"></div>
                  <span className="text-xs text-[#aaa79f]">or</span>
                  <div className="h-px flex-1 bg-[#e5ddd2]"></div>
                </div>

                <button
                  type="button"
                  className="w-full rounded-full border border-[#d8d0c4] bg-[#f8f4ec] px-6 py-3.5 text-sm font-semibold text-[#59635c] transition hover:border-[#aabd9f] hover:bg-[#eef2e9]"
                >
                  Continue with Google
                </button>

                <p className="pt-2 text-center text-sm text-[#737a73]">
                  Don't have an account?{" "}
                  <Link
                    href="/login"
                    className="font-semibold text-[#30483a] hover:text-[#efa3aa]"
                  >
                    Create one
                  </Link>
                </p>

              </form>
            ) : (
              <div className="mt-10 rounded-[26px] bg-[#eef2e9] p-7 text-center">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#fffdf8] text-2xl text-[#30483a]">
                  ✓
                </div>

                <h2 className="mt-5 font-serif text-3xl text-[#26313f]">
                  Welcome back!
                </h2>

                <p className="mt-3 text-sm leading-6 text-[#737a73]">
                  Your sign-in form is ready. We will connect it to real
                  authentication when we build the backend.
                </p>

                <Link
                  href="/properties"
                  className="mt-6 inline-flex rounded-full bg-[#26313f] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#30483a]"
                >
                  Explore properties →
                </Link>

              </div>
            )}

          </div>
        </div>
      </div>
    </main>
  );
}