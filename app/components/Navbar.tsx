"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Image from "next/image";


const navLinks = [
  { name: "Home", path: "/home" },
  { name: "Explore", path: "/explore" },
  { name: "Become a Host", path: "/host" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        
        {/*<Link
          href="/"
          className="text-2xl font-bold text-rose-500 tracking-tight
                     transition-transform duration-200 active:scale-95"
        >
          StayNest
        </Link>*/}
        
        <Link href="/" className="flex items-center gap-2">
  <Image
    src="/im.png"
    alt="StayNest Logo"
    width={36}
    height={36}
    className="rounded-full"
  />
  <span className="text-2xl font-bold text-rose-500">
    StayNest
  </span>
</Link>




        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;

            return (
              <Link
                key={link.path}
                href={link.path}
                className={`relative group transition-all duration-300
                  ${isActive ? "text-rose-500" : "text-gray-700 hover:text-rose-500"}
                  active:scale-95`}
              >
                {link.name}

                <span
                  className={`absolute left-0 -bottom-1 h-[2px] bg-rose-500 rounded-full
                    transition-all duration-300
                    ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
                />
              </Link>
              
              
            );
          })}
        </div>

        {/* Desktop Right Actions */}
        

        
        <div className="hidden md:flex items-center gap-4">
          
          <Link
            href="/login"
            className="text-sm text-gray-700 hover:text-rose-500 transition
                       active:scale-95"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="bg-rose-500 text-white px-5 py-2 rounded-full text-sm font-medium
                       hover:bg-rose-600 transition-all duration-200
                       active:scale-95 hover:scale-105"
          >
            Sign up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl text-gray-700"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t px-6 py-5 space-y-4">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;

            return (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setOpen(false)}
                className={`block font-medium
                  ${isActive ? "text-rose-500" : "text-gray-700 hover:text-rose-500"}`}
              >
                {link.name}
              </Link>
              
            );
          })}
          

          <div className="pt-4 border-t space-y-3">
            <Link
  href="/experiences"
  className="fixed bottom-6 right-6 z-50
             bg-gradient-to-r from-rose-500 to-pink-500
             text-white px-6 py-3 rounded-full shadow-2xl
             flex items-center gap-2
             hover:scale-110 transition-all md:hidden"
>
  ✨ Discover
</Link>

            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="block text-gray-700 hover:text-rose-500"
            >
              Login
            </Link>

            <Link
              href="/signup"
              onClick={() => setOpen(false)}
              className="block text-center bg-rose-500 text-white py-2 rounded-full
                         font-medium hover:bg-rose-600 transition"
            >
              Sign up
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
