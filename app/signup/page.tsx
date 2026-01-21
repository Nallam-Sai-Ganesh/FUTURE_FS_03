"use client";

import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();

  return (
    <main className="max-w-md mx-auto px-6 py-16">
      <h1 className="text-2xl font-bold mb-6">Sign Up</h1>

      <input
        type="text"
        placeholder="Name"
        className="w-full border p-3 rounded mb-4"
      />

      <input
        type="email"
        placeholder="Email"
        className="w-full border p-3 rounded mb-4"
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full border p-3 rounded mb-4"
      />

      <button
        onClick={() => router.push("/home")}
        className="w-full bg-red-500 text-white py-3 rounded hover:bg-red-600"
      >
        Create Account
      </button>
    </main>
  );
}
