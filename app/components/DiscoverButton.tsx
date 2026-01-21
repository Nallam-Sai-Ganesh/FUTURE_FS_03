"use client";

import { useState } from "react";
import Link from "next/link";

export default function DiscoverButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50
        bg-gradient-to-r from-rose-500 to-pink-500
        text-white px-7 py-4 rounded-full shadow-2xl
        flex items-center gap-2
        hover:scale-110 active:scale-95
        transition-all duration-300"
      >
        ✨ Discover
      </button>

      {/* Backdrop */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/30 z-40"
        />
      )}

      {/* Popover */}
      {open && (
        <div
          className="fixed bottom-24 right-6 z-50 w-64
          bg-white rounded-3xl shadow-2xl
          overflow-hidden animate-fadeIn"
        >
          <Link
            href="/experiences"
            className="block px-6 py-4 hover:bg-gray-100"
            onClick={() => setOpen(false)}
          >
            <div className="font-semibold text-black">🌍 Experiences</div>
            <p className="text-sm text-gray-500">
              Unique things to do
            </p>
          </Link>

          <Link
            href="/services"
            className="block px-6 py-4 hover:bg-gray-100"
            onClick={() => setOpen(false)}
          >
            <div className="font-semibold text-black">🛎️ Services</div>
            <p className="text-sm text-gray-500">
              Add-ons for your stay
            </p>
          </Link>
        </div>
      )}
    </>
  );
}
