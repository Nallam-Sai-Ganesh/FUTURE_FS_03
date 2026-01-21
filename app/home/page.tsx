"use client";

import { useRouter } from "next/navigation";
import { stays } from "../data/stays";
import Image from "next/image";

export default function HomePage() {
  const router = useRouter();

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      {/* HERO SECTION */}
      <section className="relative h-[70vh] rounded-3xl overflow-hidden mb-20">
        {/* Background Image */}
        <Image
          src="https://images.unsplash.com/photo-1505691938895-1758d7feb511"
          alt="Luxury stay"
          fill
          className="object-cover"
          unoptimized
          priority
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            Find your next <br className="hidden md:block" />
            perfect stay
          </h1>

          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-8">
            Discover unique homes, experiences, and places — just like Airbnb,
            but better with StayNest.
          </p>

          <button
            onClick={() => router.push("/explore")}
            className="bg-rose-500 text-white px-10 py-4 rounded-full
            font-semibold text-lg hover:bg-rose-600
            hover:scale-105 transition-all shadow-lg"
          >
            Explore Stays
          </button>
        </div>
      </section>
      

      
    </main>
  );
}
