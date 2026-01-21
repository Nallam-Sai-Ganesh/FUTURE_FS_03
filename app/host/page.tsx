"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

export default function BecomeHostPage() {
  const router = useRouter();
  const formRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState(1);
  const [propertyType, setPropertyType] = useState("");
  const [city, setCity] = useState("");
  const [price, setPrice] = useState("");

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleFinish = () => {
    if (!propertyType || !city || !price) {
      alert("Please complete all details before finishing.");
      return;
    }

    console.log("HOST DATA:", {
      propertyType,
      city,
      price,
    });

    alert("🎉 Your hosting setup is complete!");
    router.push("/home");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-white">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
            Become a Host on{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500">
              StayNest
            </span>
          </h1>

          <p className="mt-6 text-gray-700 text-lg max-w-xl">
            Share your space, welcome guests, and earn money with confidence.
          </p>

          <button
            onClick={scrollToForm}
            className="mt-8 px-10 py-4 rounded-full text-lg font-semibold text-white
              bg-gradient-to-r from-rose-500 to-pink-500
              hover:scale-105 hover:shadow-xl active:scale-95
              transition-all duration-300"
          >
            Start Hosting
          </button>
        </div>

        <div className="bg-white rounded-3xl p-10 shadow-xl border border-rose-100">
          <h3 className="text-xl font-semibold text-gray-800">
            Estimated monthly earnings
          </h3>
          <p className="mt-4 text-4xl font-bold text-rose-500">₹45,000</p>
          <p className="mt-3 text-sm text-gray-600">
            Based on a 2-bedroom home hosted 15 nights/month.
          </p>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900">
            Hosting made easy
          </h2>

          <div className="mt-14 grid md:grid-cols-3 gap-10">
            {[
              { icon: "🏠", title: "List your place", desc: "Add photos, details and pricing in minutes." },
              { icon: "💬", title: "Welcome guests", desc: "Chat, approve bookings and manage stays." },
              { icon: "💰", title: "Get paid", desc: "Receive secure payments directly to your bank." },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 text-center shadow-md
                hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="text-5xl">{item.icon}</div>
                <h3 className="mt-6 text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-gray-600 text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM */}
      <section ref={formRef} className="max-w-4xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold text-gray-900 mb-10">
          Tell us about your place
        </h2>

        <div className="bg-white rounded-3xl p-10 shadow-xl border">
          {/* STEP 1 */}
          {step === 1 && (
            <>
              <label className="block text-sm font-semibold text-gray-800">
                Property type
              </label>

             <select
  value={propertyType}
  onChange={(e) => setPropertyType(e.target.value)}
  className="
    mt-3 w-full rounded-xl border
    bg-white text-gray-900
    px-4 py-3 text-base
    focus:ring-2 focus:ring-rose-400 focus:outline-none
  "
>

                <option value="">Select type</option>
                <option>Apartment</option>
                <option>House</option>
                <option>Villa</option>
                <option>Hotel</option>
              </select>

              <button
                onClick={() => {
                  if (!propertyType) {
                    alert("Please select a property type.");
                    return;
                  }
                  setStep(2);
                }}
                className="mt-8 px-8 py-3 rounded-full font-semibold text-white
                bg-rose-500 hover:bg-rose-600 hover:shadow-lg
                active:scale-95 transition-all"
              >
                Next
              </button>
            </>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <>
              <label className="block text-sm font-semibold text-gray-800">
                City
              </label>

              <input
  value={city}
  onChange={(e) => setCity(e.target.value)}
  placeholder="Goa, Bengaluru, Mumbai..."
  className="
    mt-3 w-full rounded-xl border
    bg-white text-gray-900 placeholder-gray-500
    px-4 py-3 text-base
    focus:ring-2 focus:ring-rose-400 focus:outline-none
  "
/>


              <div className="flex gap-4 mt-8">
                <button
                  onClick={() => setStep(1)}
                  className="px-8 py-3 rounded-full border font-semibold
                  hover:bg-gray-100 transition"
                >
                  Back
                </button>

                <button
                  onClick={() => {
                    if (!city) {
                      alert("Please enter your city.");
                      return;
                    }
                    setStep(3);
                  }}
                  className="px-8 py-3 rounded-full font-semibold text-white
                  bg-rose-500 hover:bg-rose-600 hover:shadow-lg transition"
                >
                  Next
                </button>
              </div>
            </>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <>
              <label className="block text-sm font-semibold text-gray-800">
                Price per night (₹)
              </label>

              <input
  type="number"
  value={price}
  onChange={(e) => setPrice(e.target.value)}
  placeholder="2500"
  className="
    mt-3 w-full rounded-xl border
    bg-white text-gray-900 placeholder-gray-500
    px-4 py-3 text-base
    focus:ring-2 focus:ring-rose-400 focus:outline-none
  "
/>

              <div className="flex gap-4 mt-8">
                <button
                  onClick={() => setStep(2)}
                  className="px-8 py-3 rounded-full border font-semibold
                  hover:bg-gray-100 transition"
                >
                  Back
                </button>

                <button
                  onClick={handleFinish}
                  className="px-8 py-3 rounded-full font-semibold text-white
                  bg-gradient-to-r from-rose-500 to-pink-500
                  hover:shadow-xl hover:scale-105 transition-all"
                >
                  Finish
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 text-center">
        <h2 className="text-4xl font-bold text-gray-900">
          Ready to start hosting?
        </h2>

        <button
          onClick={scrollToForm}
          className="mt-8 px-12 py-4 rounded-full text-lg font-semibold text-white
          bg-gradient-to-r from-rose-500 to-pink-500
          hover:scale-110 hover:shadow-2xl active:scale-95 transition-all"
        >
          Get Started Today
        </button>
      </section>
    </div>
  );
}
