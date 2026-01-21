"use client";

import Image from "next/image";

interface Experience {
  title: string;
  location: string;
  price: number;
  duration: string;
  rating: number;
  image: string;
}

export default function ExperienceCard({
  title,
  location,
  price,
  duration,
  rating,
  image,
}: Experience) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden">
      <div className="relative h-44 w-full">
        <Image src={image} alt={title} fill className="object-cover" unoptimized />
      </div>

      <div className="p-4 space-y-2">
        <h3 className="font-semibold text-lg text-black">{title}</h3>
        <p className="text-gray-500 text-sm text-black">{location}</p>

        <div className="flex justify-between items-center text-sm mt-2 text-black">
          <span>⏱ {duration}</span>
          <span className="text-yellow-500">★ {rating}</span>
        </div>

        <div className="font-bold mt-2 text-black">
          ₹{price} <span className="text-gray-500 text-sm">/ person</span>
        </div>

        <button className="w-full mt-3 bg-black text-white py-2 rounded-lg hover:bg-gray-900 transition">
          Book Experience
        </button>
      </div>
    </div>
  );
}
