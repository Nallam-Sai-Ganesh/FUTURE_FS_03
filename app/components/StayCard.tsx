"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Stay {
  id: number;
  title: string;
  location: string;
  price: string;
  image: string;
  rating?: number;
  reviews?: number;
  beds?: number;
  bathrooms?: number;
}

export default function StayCard({
  id,
  title,
  location,
  price,
  image,
  rating = 4.5,
  reviews = 23,
  beds = 2,
  bathrooms = 1,
}: Stay) {
  const [saved, setSaved] = useState(false);

  // ✅ Load wishlist state
  useEffect(() => {
    const wishlist = JSON.parse(
      localStorage.getItem("wishlist") || "[]"
    );
    setSaved(wishlist.includes(id));
  }, [id]);

  // ✅ Toggle wishlist
  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault(); // stop card navigation
    e.stopPropagation();

    const wishlist = JSON.parse(
      localStorage.getItem("wishlist") || "[]"
    );

    let updated;
    if (wishlist.includes(id)) {
      updated = wishlist.filter((i: number) => i !== id);
      setSaved(false);
    } else {
      updated = [...wishlist, id];
      setSaved(true);
    }

    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  return (
    <Link href={`/stay/${id}`} className="block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer relative">

        {/* ❤️ WISHLIST */}
        <button
          onClick={toggleWishlist}
          className="absolute top-3 right-3 z-10 text-xl"
        >
          {saved ? "❤️" : "🤍"}
        </button>

        <div className="relative h-48 w-full">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            unoptimized
          />
        </div>

        <div className="p-4 space-y-2 bg-white">
          <h3 className="font-semibold text-lg text-rose-900 truncate">
            {title}
          </h3>

          <p className="text-rose-600 text-sm">{location}</p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-sm">
              <span className="text-yellow-500">★</span>
              <span className="font-semibold text-gray-500">{rating}</span>
              <span className="text-gray-500">
                ({reviews})
              </span>
            </div>

            <span className="font-bold text-gray-900">
              {price}
              <span className="text-gray-500 text-sm"> / night</span>
            </span>
          </div>

          <div className="flex gap-4 text-sm text-gray-700">
            <span>🛏 {beds}</span>
            <span>🛁 {bathrooms}</span>
          </div>
          <button
  onClick={(e) => {
    e.stopPropagation();
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`,
      "_blank"
    );
  }}
  className="flex items-center gap-2 px-4 py-2 bg-rose-500 text-white text-sm font-medium rounded-lg 
             shadow-sm hover:bg-rose-600 active:scale-95 transition-all duration-200"
>
  <span>📍</span>
  View on map
</button>

          <button
            className="w-full mt-4 bg-rose-500 text-white py-2 rounded-lg font-semibold
            hover:bg-rose-600 hover:scale-105 transition-all"
          >
            Book Now
          </button>
        </div>
      </div>
    </Link>
  );
}
