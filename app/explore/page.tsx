"use client";

import { useState } from "react";
import StayCard from "../components/StayCard";
import { stays } from "../data/stays";
import Link from "next/link";


export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  // ✅ FILTER + SORT LOGIC
  let filteredStays = stays.filter((stay) =>
    `${stay.title} ${stay.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (sort === "price-low") {
    filteredStays.sort((a, b) => Number(a.price) - Number(b.price));
  }

  if (sort === "price-high") {
    filteredStays.sort((a, b) =>Number(b.price) - Number(a.price));
  }

  if (sort === "rating") {
    filteredStays.sort((a, b) => b.rating - a.rating);
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">Explore Stays</h1>

      {/* 🔍 SEARCH BAR */}
      <input
        type="text"
        placeholder="Search by city or stay name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="
          w-full mb-6 px-4 py-3 rounded-xl border
          bg-white text-gray-900 placeholder-gray-500
          focus:ring-2 focus:ring-rose-400 focus:outline-none
        "
      />

      {/* 🔽 SORT FILTER */}
  <div className="mb-8 flex items-center justify-between">
  {/* Wishlist Icon */}
  <Link
    href="/wishlist"
    className="flex items-center gap-2 text-gray-700 hover:text-rose-500 transition"
  >
    <span className="text-xl">❤️</span>
    <span className="hidden sm:inline text-sm font-medium">
      Wishlist
    </span>
  </Link>

  {/* 🔽 SORT FILTER */}
  <select
    value={sort}
    onChange={(e) => setSort(e.target.value)}
    className="border rounded-xl px-4 py-2 bg-black text-sm text-white"
  >
    <option value="">Sort by</option>
    <option value="price-low">Price: Low → High</option>
    <option value="price-high">Price: High → Low</option>
    <option value="rating">Top Rated</option>
  </select>
</div>


      {/* RESULTS */}
      {filteredStays.length === 0 ? (
        <p className="text-gray-500 text-center">
          No stays found 😕
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredStays.map((stay) => (
            <StayCard
              key={stay.id}
              id={stay.id}
              title={stay.title}
              location={stay.location}
              price={stay.price}
              image={stay.image}
              rating={stay.rating}
              reviews={stay.reviews}
              beds={stay.beds}
              bathrooms={stay.bathrooms}
            />
          ))}
        </div>
      )}
    </main>
  );
}
