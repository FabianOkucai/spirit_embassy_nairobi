"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 bg-transparent py-8">
      <div className="container mx-auto px-6 flex justify-end">
        <Link
          href="https://goodnewsworld.com"
          target="_blank"
          className="px-8 py-3 bg-gold text-blue-dark rounded-full text-sm font-bold hover:bg-gold-light transition-all transform hover:scale-105 shadow-lg shadow-gold/20"
        >
          GIVE ONLINE
        </Link>
      </div>
    </nav>
  );
}
