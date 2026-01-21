"use client";

import Image from "next/image";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">

      {/* LOGO */}
      <div className="relative w-16 h-16 mb-6 animate-pulse">
        <Image
          src="/im.png"
          alt="StayNest"
          fill
          className="object-contain"
        />
      </div>

      {/* BRAND NAME */}
      <h1 className="text-2xl font-bold text-rose-500 tracking-wide">
        StayNest
      </h1>

      {/* LOADING DOTS */}
      <div className="flex gap-2 mt-4">
        <span className="w-2 h-2 bg-rose-500 rounded-full animate-bounce [animation-delay:0ms]" />
        <span className="w-2 h-2 bg-rose-500 rounded-full animate-bounce [animation-delay:150ms]" />
        <span className="w-2 h-2 bg-rose-500 rounded-full animate-bounce [animation-delay:300ms]" />
      </div>

      {/* SUBTEXT */}
      <p className="mt-6 text-gray-500 text-sm">
        Finding the perfect stay for you…
      </p>
    </div>
  );
}
