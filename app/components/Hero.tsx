"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "../../styles/Home.module.css";
import { ArrowUpRight, Menu, X } from "lucide-react";

export default function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
   <header className="relative bg-gradient-to-b from-[#002B6B]/80 via-[#4C6FBF]/30 to-[#EDEDED]/80">

      {/* Navbar */}
      <nav className="container mx-auto flex justify-between items-center px-6 py-4 relative">
        {/* Logo */}
        <div className={styles.logoContainer}>
          <img
            src="/images/white-logo.png"
            alt="Samagra Logo"
            className={styles.logo}
          />
        </div>

        {/* Desktop Links */}
        <ul className={`${styles.homeNav} hidden md:flex gap-8 lg:gap-6`}>
  <li><Link href="/">Home</Link></li>
  <li><Link href="/about">About</Link></li>
  <li><Link href="/services">Services</Link></li>
  <li><Link href="/contact">Contact Us</Link></li>
  <li><Link href="/books">Books</Link></li>
  <li><Link href="/more">More</Link></li>
</ul>

        {/* Buttons (desktop) */}
        <div className="hidden md:flex items-center gap-4 lg:gap-3">
  <button className={styles.bookButton}>
    <span className={styles.buttonText}>Book Webinar</span>
    <span className={styles.arrowCircle}>
      <ArrowUpRight className={styles.arrowIcon} />
    </span>
  </button>

  <button className={styles.loginButton}>Login</button>
</div>

        {/* Mobile Burger */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X color="white" size={28} /> : <Menu color="white" size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-[#002B6B] flex flex-col items-center py-4 gap-4 md:hidden z-50 text-white">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/contact">Contact Us</Link>
            <Link href="/books">Books</Link>
            <Link href="/more">More</Link>
            <button className={styles.bookButton}>
              <span className={styles.buttonText}>Book Webinar</span>
              <span className={styles.arrowCircle}>
                <ArrowUpRight className={styles.arrowIcon} />
              </span>
            </button>
            <button className={styles.loginButton}>Login</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="container mx-auto px-6 text-center py-24">
        {/* Badge */}
        <span className={styles.heroBadge}>
          Your #1 Platform for Business Development
        </span>

        <h1 className={styles.heroHeading}>
          <span>Transform Your</span><br />
          <span>Business, Leadership Life</span><br />
          <span>with Samagra</span>
        </h1>

        <p className={styles.heroSubtext}>
          Expert-led webinars, programs, and coaching designed for <br />
          entrepreneurs & leaders.
        </p>

        {/* Hero Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
          <button className="px-6 py-3 rounded-full border border-white text-white hover:bg-white hover:text-[#7B61EB] transition">
            Business Ideas
          </button>
          <button className="px-6 py-3 rounded-full bg-white text-[#7B61EB] hover:bg-gray-100 transition shadow-lg">
            Explore Our Services
          </button>
        </div>
      </div>
    </header>
  );
}
