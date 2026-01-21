import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-20">
      <div className="max-w-7xl mx-auto px-6 py-14">

        {/* TOP SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* LOGO + DESCRIPTION */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image
                src="/im.png"
                alt="StayNest Logo"
                width={36}
                height={36}
                className="rounded-full"
              />
              <span className="text-xl font-bold text-rose-500">
                StayNest
              </span>
            </Link>

            <p className="text-gray-600 text-sm leading-relaxed">
              Find unique stays, experiences, and places that feel like home
              anywhere in the world.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h4 className="font-semibold mb-4">Explore</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><Link href="/explore" className="hover:text-rose-500">Stays</Link></li>
              <li><Link href="/experiences" className="hover:text-rose-500">Experiences</Link></li>
              <li><Link href="/services" className="hover:text-rose-500">Services</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Hosting</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><Link href="/host" className="hover:text-rose-500">Become a Host</Link></li>
              <li><Link href="#" className="hover:text-rose-500">Host Resources</Link></li>
              <li><Link href="#" className="hover:text-rose-500">Community</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><Link href="#" className="hover:text-rose-500">Help Center</Link></li>
              <li><Link href="#" className="hover:text-rose-500">Safety</Link></li>
              <li><Link href="#" className="hover:text-rose-500">Terms & Privacy</Link></li>
            </ul>
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="border-t mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} StayNest. All rights reserved. <b>Designed by Nallam Sai Ganesh</b></p>

          <div className="flex gap-5">
            <Link href="#" className="hover:text-rose-500">Privacy</Link>
            <Link href="#" className="hover:text-rose-500">Terms</Link>
            <Link href="#" className="hover:text-rose-500">Sitemap</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
