"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { stays } from "../../data/stays";
import { useState } from "react";

export default function PaymentPage() {
  const { id } = useParams();
  const router = useRouter();
  const stay = stays.find((s) => s.id === Number(id));
  const [isPaid, setIsPaid] = useState(false);

  if (!stay) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Stay not found
      </div>
    );
  }

  const handlePayment = () => {
    // Simulate payment
    setIsPaid(true);
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-16">
      <div className="max-w-3xl w-full bg-white rounded-3xl shadow-xl overflow-hidden">
        {/* HEADER */}
        <div className="relative h-64 w-full">
          <Image
            src={stay.image}
            alt={stay.title}
            fill
            className="object-cover"
            unoptimized
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <h1 className="text-3xl md:text-4xl font-bold text-white text-center px-4">
              Confirm Your Booking
            </h1>
          </div>
        </div>

        {/* DETAILS */}
        <div className="p-8 space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900">{stay.title}</h2>
          <p className="text-gray-600">{stay.location}</p>

          <div className="flex items-center justify-between bg-gray-100 p-4 rounded-xl">
            <div className="flex items-center gap-4">
              <span className="text-yellow-400 text-lg">★</span>
              <span className="font-semibold text-black">{stay.rating ?? 4.5}</span>
              <span className="text-gray-500 text-sm">({stay.reviews ?? 23} reviews)</span>
            </div>
            <div className="text-lg font-bold text-gray-900">
              ₹{stay.price}{" "}
              <span className="text-gray-500 text-sm">/ night</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-gray-700 text-black">
            <span>🛏 Beds: {stay.beds ?? 2}</span>
            <span>🛁 Baths: {stay.bathrooms ?? 1}</span>
          </div>

          <p className="text-gray-700 ">{stay.description}</p>

          {/* SUMMARY */}
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-4">
            <h3 className="font-semibold text-lg text-black">Booking Summary</h3>
            <div className="flex justify-between text-gray-700">
              <span>Price per night</span>
              <span>₹{stay.price}</span>
            </div>
            <div className="flex justify-between text-gray-700">
              <span>Nights</span>
              <span>1</span>
            </div>
            <div className="flex justify-between text-gray-900 font-bold text-lg">
              <span>Total</span>
              <span>₹{stay.price}</span>
            </div>
          </div>

          {/* PAYMENT BUTTON */}
          {!isPaid ? (
            <button
              onClick={handlePayment}
              className="w-full py-4 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold text-lg hover:scale-105 hover:shadow-xl transition-all"
            >
              Pay Now
            </button>
          ) : (
            <div className="text-center p-6 bg-green-50 border border-green-200 rounded-2xl">
              <h2 className="text-2xl font-bold text-green-700 mb-2">
                🎉 Booking Confirmed!
              </h2>
              <p className="text-green-800">
                Your stay at <span className="font-semibold">{stay.title}</span> is confirmed.
              </p>
              <button
                onClick={() => router.push("/explore")}
                className="mt-6 px-8 py-3 bg-green-600 text-white rounded-full font-semibold hover:bg-green-700 transition"
              >
                Back to Explore
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
