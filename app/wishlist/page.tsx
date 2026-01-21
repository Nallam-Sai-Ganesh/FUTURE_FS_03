"use client";

import { useEffect, useState } from "react";
import StayCard from "../components/StayCard";
import { stays } from "../data/stays";

export default function WishlistPage() {
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);

  // Load wishlist from localStorage
  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("wishlist") || "[]"
    );
    setWishlistIds(saved);
  }, []);

  // Filter stays based on wishlist ids
  const wishlistStays = stays.filter((stay) =>
    wishlistIds.includes(stay.id)
  );

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">
        ❤️ Your Wishlist
      </h1>

      {wishlistStays.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">
            No stays saved yet
          </p>
          <p className="text-sm text-gray-400 mt-2">
            Tap the ❤️ icon to save your favorite places
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {wishlistStays.map((stay) => (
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
