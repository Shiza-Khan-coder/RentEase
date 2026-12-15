"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomSelect({
  value,
  options,
  onChange,
}) {
  const [open, setOpen] = useState(false);
  const selectRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={selectRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between bg-transparent text-left text-sm font-medium text-[#26313f] outline-none"
      >
        <span>{value}</span>

        <span
          className={`text-[#596b58] text-sm transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        >
          ↓
        </span>
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-[calc(100%+12px)] z-[100] overflow-hidden rounded-[18px] border border-[#e2dbd0] bg-[#fffdf8] p-2 shadow-[0_18px_45px_rgba(38,49,63,0.14)]">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded-[12px] px-4 py-3 text-left text-sm transition ${
                value === option
                  ? "bg-[#eef2e9] font-semibold text-[#30483a]"
                  : "text-[#59635c] hover:bg-[#f9e7e8] hover:text-[#26313f]"
              }`}
            >
              <span>{option}</span>

              {value === option && (
                <span className="text-[#efa3aa]">✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}