"use client";

import Image from "next/image";
import { stays } from "../data/stays";

export default function TripsPage() {
  // for now we simulate "booked stays"
  const bookedStays = stays.slice(0, 3);

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">Your Trips</h1>

      {bookedStays.length === 0 ? (
        <p className="text-gray-600">No trips booked yet.</p>
      ) : (
        <div className="space-y-6">
          {bookedStays.map((stay) => (
            <div
              key={stay.id}
              className="flex flex-col sm:flex-row gap-4
              bg-white rounded-2xl shadow-md p-4"
            >
              <div className="relative w-full sm:w-56 h-40 rounded-xl overflow-hidden">
                <Image
                  src={stay.image}
                  alt={stay.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>

              <div className="flex-1">
                <h2 className="text-xl font-semibold">
                  {stay.title}
                </h2>
                <p className="text-gray-600">{stay.location}</p>

                <div className="flex items-center gap-2 mt-2 text-sm">
                  <span className="text-green-600 font-medium">
                    ✔ Upcoming
                  </span>
                  <span className="text-gray-400">•</span>
                  <span>₹{stay.price} / night</span>
                </div>

                <button
                  className="mt-4 px-5 py-2 rounded-lg border
                  hover:bg-gray-100 transition"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
