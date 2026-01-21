"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { stays } from "../../data/stays";

export default function StayDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const stay = stays.find((s) => s.id === Number(id));

  if (!stay) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Stay not found
      </div>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      {/* IMAGE */}
      <div className="relative w-full h-[450px] rounded-3xl overflow-hidden mb-8">
        <Image
          src={stay.image}
          alt={stay.title}
          fill
          className="object-cover"
          unoptimized
        />
      </div>

      {/* TITLE + LOCATION */}
      <h1 className="text-3xl font-bold text-white-900">
        {stay.title}
      </h1>
      <p className="text-gray-600 mt-1">{stay.location}</p>

      {/* RATING */}
      <div className="flex items-center gap-2 mt-3">
        <span className="text-yellow-400 text-lg">★</span>
        <span className="font-semibold">
          {stay.rating ?? 4.5}
        </span>
        <span className="text-white-500 text-sm">
          ({stay.reviews ?? 23} reviews)
        </span>
      </div>

      {/* INFO */}
      <div className="flex gap-6 mt-4 text-white-700">
        <span>🛏 {stay.beds ?? 2} beds</span>
        <span>🛁 {stay.bathrooms ?? 1} baths</span>
      </div>

      {/* DESCRIPTION */}
      <p className="mt-6 text-gray-700 leading-relaxed">
        {stay.description ??
          "A beautiful and comfortable stay, perfect for relaxing and exploring the surroundings."}
      </p>

      {/* PRICE + CTA */}
      <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div className="text-2xl font-bold text-white-900">
          ₹{stay.price}
          <span className="text-base font-normal text-gray-500">
            {" "}
            / night
          </span>
        </div>

        <button
  onClick={() => router.push(`/payment/${stay.id}`)}
  className="px-10 py-3 rounded-full text-white font-semibold
  bg-gradient-to-r from-rose-500 to-pink-500
  hover:scale-105 hover:shadow-xl transition-all"
>
  Book Now
</button>

      </div>
      

      {/* BACK */}
      <button
        onClick={() => router.back()}
        className="mt-10 text-gray-600 hover:underline"
      >
        ← Back to explore
      </button>
    </main>
  );
}