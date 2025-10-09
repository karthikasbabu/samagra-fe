"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "../../styles/Home.module.css";
import { ArrowUpRight, Menu, X } from "lucide-react";

export default function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="relative bg-gradient-to-b from-[rgb(39,29,113)]/80 via-[#4C6FBF]/30 to-[#EDEDED]/80">
      {/* Navbar */}
     <nav className="mx-auto flex flex-wrap justify-between items-center px-4 md:px-6 py-4 relative">

        {/* Logo */}
        <div className={`${styles.logoContainer} flex-shrink-0`}>
  <img
    src="/images/white-logo.png"
    alt="Samagra Logo"
    className={`${styles.logo} block w-[140px] md:w-[160px] lg:w-[180px]`}
  />
</div>


        {/* Desktop Links (visible from 821px and above) */}
        <ul className={`${styles.homeNav} hidden min-[821px]:flex gap-8 lg:gap-6`}>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/contact">Contact Us</Link></li>
          <li><Link href="/books">Books</Link></li>
          <li><Link href="/more">More</Link></li>
        </ul>

        {/* Buttons (desktop only, hidden up to 820px) */}
        <div className="hidden min-[821px]:flex items-center gap-4 lg:gap-3">
          <button className={styles.bookButton}>
            <span className={styles.buttonText}>Book Webinar</span>
            <span className={styles.arrowCircle}>
              <ArrowUpRight className={styles.arrowIcon} />
            </span>
          </button>
          <button className={styles.loginButton}>Login</button>
        </div>

        {/* Mobile Burger (visible up to and including 820px) */}
        <div className="max-[820.9px]:flex hidden items-center">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? (
              <X color="white" size={28} />
            ) : (
              <Menu color="white" size={28} />
            )}
          </button>
        </div>

        {/* Mobile Menu (visible up to and including 820px) */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-[rgb(39,29,113)] flex flex-col items-center py-4 gap-4 max-[820.9px]:flex hidden z-50 text-white">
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
        <span className={styles.heroBadge}>
          Your #1 Platform for Business Development
        </span>

       <h1 className={styles.heroHeading}>
  Transform Your Business, Leadership & Life with Samagra
</h1>

        <p className={styles.heroSubtext}>
          Expert-led webinars, programs, and coaching designed for <br />
          entrepreneurs & leaders.
        </p>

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
