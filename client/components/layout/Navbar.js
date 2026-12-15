"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e8e1d7] bg-[#f8f4ec]/95 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">

        <Link href="/" className="flex items-center gap-3">
          <div className="relative flex h-11 w-11 items-center justify-center">
            <div className="absolute left-1 top-2 h-6 w-7 rotate-0 border-l-[3px] border-t-[3px] border-[#26313f]"></div>

            <div className="absolute left-[15px] top-[13px] grid grid-cols-2 gap-[3px]">
              <span className="h-[5px] w-[5px] rounded-[1px] bg-[#efa3aa]"></span>
              <span className="h-[5px] w-[5px] rounded-[1px] bg-[#efa3aa]"></span>
              <span className="h-[5px] w-[5px] rounded-[1px] bg-[#efa3aa]"></span>
              <span className="h-[5px] w-[5px] rounded-[1px] bg-[#efa3aa]"></span>
            </div>

            <div className="absolute bottom-1 left-0 h-[3px] w-10 -rotate-6 rounded-full bg-[#aabd9f]"></div>
          </div>

          <div className="leading-none">
            <div className="font-serif text-[27px] tracking-[-1.5px]">
              <span className="text-[#26313f]">Rent</span>
              <span className="text-[#efa3aa]">Ease</span>
            </div>

            <div className="mt-1 text-[6px] font-medium tracking-[3px] text-[#647080]">
              FIND • RENT • LIVE BETTER
            </div>
          </div>
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-[#26313f] transition hover:text-[#efa3aa]"
          >
            Home
          </Link>

          <Link
            href="/properties"
            className="text-sm font-medium text-[#26313f] transition hover:text-[#efa3aa]"
          >
            Properties
          </Link>

          <Link
            href="/locations"
            className="text-sm font-medium text-[#26313f] transition hover:text-[#efa3aa]"
          >
            Locations
          </Link>

          <Link
            href="/about"
            className="text-sm font-medium text-[#26313f] transition hover:text-[#efa3aa]"
          >
            About
          </Link>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/list-property"
            className="rounded-full border border-[#d9d0c3] px-5 py-2.5 text-sm font-medium text-[#26313f] transition hover:border-[#aabd9f] hover:bg-[#eef2e9]"
          >
            List Property
          </Link>

          <Link
            href="/login"
            className="rounded-full bg-[#26313f] px-5 py-2.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            Sign In
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9d0c3] md:hidden"
          aria-label="Open menu"
        >
          <div className="space-y-1.5">
            <span className="block h-[2px] w-5 bg-[#26313f]"></span>
            <span className="block h-[2px] w-5 bg-[#26313f]"></span>
            <span className="block h-[2px] w-5 bg-[#26313f]"></span>
          </div>
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-[#e8e1d7] bg-[#f8f4ec] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">

            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="text-[#26313f] transition hover:text-[#efa3aa]"
            >
              Home
            </Link>

            <Link
              href="/properties"
              onClick={() => setMenuOpen(false)}
              className="text-[#26313f] transition hover:text-[#efa3aa]"
            >
              Properties
            </Link>

            <Link
              href="/locations"
              onClick={() => setMenuOpen(false)}
              className="text-[#26313f] transition hover:text-[#efa3aa]"
            >
              Locations
            </Link>

            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="text-[#26313f] transition hover:text-[#efa3aa]"
            >
              About
            </Link>

            <Link
              href="/list-property"
              onClick={() => setMenuOpen(false)}
              className="rounded-full border border-[#d9d0c3] px-5 py-3 text-center text-[#26313f]"
            >
              List Property
            </Link>

            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="rounded-full bg-[#26313f] px-5 py-3 text-center text-white"
            >
              Sign In
            </Link>

          </div>
        </div>
      )}
    </header>
  );
}