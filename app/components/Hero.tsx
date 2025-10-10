"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "../../styles/Home.module.css";
import { ArrowUpRight, Menu, X } from "lucide-react";


export default function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="relative bg-gradient-to-b from-[#263684]/80 via-[#A9AFCD]/30 to-[#fff]/80">
      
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
         <li>
  <Link
    href="/about"
    onClick={(e) => e.preventDefault()} // stops navigation
  >
    About
  </Link>
</li>
          <li><Link href="/services" onClick={(e) => e.preventDefault()} >Services</Link></li>
          <li><Link href="/contact">Contact Us</Link></li>
          <li><Link href="/books" onClick={(e) => e.preventDefault()} >Books</Link></li>
          <li><Link href="/more" onClick={(e) => e.preventDefault()} >More</Link></li>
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
            <Link href="/about" onClick={(e) => e.preventDefault()} >About</Link>
            <Link href="/services" onClick={(e) => e.preventDefault()} >Services</Link>
            <Link href="/contact">Contact Us</Link>
            <Link href="/books" onClick={(e) => e.preventDefault()} >Books</Link>
            <Link href="/more" onClick={(e) => e.preventDefault()} >More</Link>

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
  <Image src="/images/herobadge-icon.svg" alt="Icon" width={20} height={20} />
  Your #1 Platform for Business Development
</span>



       <h1 className={styles.heroHeading}>
  Transform Your<br />
   Business, Leadership & <br />
 Life with Samagra
</h1>
        <p className={styles.heroSubtext}>
          Expert-led webinars, programs, and coaching designed for <br />
          entrepreneurs & leaders.
        </p>

    <div className="flex justify-center items-center mt-6 font-[Manrope]">
  <div className="relative w-max flex flex-col sm:block gap-3"> {/* Stack on small screens */}
    
    {/* White base pill */}
    <div className="bg-white border border-gray-300 rounded-full px-6 py-3 flex justify-start items-center w-[230px] sm:w-[380px] h-[56px] z-0">
      <span className="text-black font-semibold text-left text-[20px] ml-4">
        Business ideas
      </span>
    </div>

    {/* Blue button */}
    <button className="w-[230px] sm:w-[250px] h-[56px] sm:absolute sm:top-0 sm:left-0 bg-[#00B2FF] text-white font-semibold text-[18px] hover:bg-[#009BE0] rounded-full shadow-md flex justify-center items-center transition transform sm:translate-x-3/4 z-10">
      Explore Our Services
    </button>
  </div>
</div>


      </div>
    </header>
  );
}
