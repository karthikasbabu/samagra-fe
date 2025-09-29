// app/components/Navbar.tsx
"use client"

import { useState } from "react"
import Link from "next/link"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="flex items-center justify-between py-6 px-[100px] bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-b-2xl shadow-lg">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img src="/logo.png" alt="Samagra Logo" className="h-10 w-auto" /> 
        <span className="font-bold text-xl">SAMAGRA</span>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex space-x-8 font-medium">
        <Link href="/" className="hover:text-gray-200 transition">Home</Link>
        <Link href="/about" className="hover:text-gray-200 transition">About</Link>
        <Link href="/services" className="hover:text-gray-200 transition">Services</Link>
        <Link href="/contact" className="hover:text-gray-200 transition">Contact Us</Link>
        <Link href="/books" className="hover:text-gray-200 transition">Books</Link>
        <Link href="/more" className="hover:text-gray-200 transition">More</Link>
      </div>

      {/* CTA Buttons */}
      <div className="hidden md:flex items-center space-x-4">
        <button className="px-5 py-2 bg-white text-purple-600 rounded-full font-semibold shadow hover:bg-gray-100 transition">
          Book Webinar →
        </button>
        <button className="px-5 py-2 bg-transparent border border-white rounded-full hover:bg-white hover:text-purple-600 transition">
          Login
        </button>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden text-white focus:outline-none"
      >
        ☰
      </button>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute top-20 left-0 w-full bg-purple-600 text-white flex flex-col items-center py-6 space-y-4 md:hidden z-50">
          <Link href="/" className="hover:text-gray-200">Home</Link>
          <Link href="/about" className="hover:text-gray-200">About</Link>
          <Link href="/services" className="hover:text-gray-200">Services</Link>
          <Link href="/contact" className="hover:text-gray-200">Contact Us</Link>
          <Link href="/books" className="hover:text-gray-200">Books</Link>
          <Link href="/more" className="hover:text-gray-200">More</Link>
          <button className="px-5 py-2 bg-white text-purple-600 rounded-full font-semibold">
            Book Webinar →
          </button>
          <button className="px-5 py-2 border border-white rounded-full">
            Login
          </button>
        </div>
      )}
    </nav>
  )
}
