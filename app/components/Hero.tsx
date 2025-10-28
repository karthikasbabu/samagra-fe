"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import styles from "../../styles/Home.module.css";
import { ArrowUpRight, Menu, X } from "lucide-react";


export default function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [active, setActive] = useState("services"); // default active
  const pathname = usePathname(); // ✅ detect active route
  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact Us" },
    { href: "/books", label: "Books" },
    { href: "/gallery", label: "Gallery" },
    { href: "/blog", label: "Blog" },
  ];
  return (
     <header className="relative h-screen overflow-hidden">

      {/* 🎬 Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="/videos/home-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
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

      {/* Desktop Links (visible from 890px and above) */}
      <ul className={`${styles.homeNav} hidden min-[890px]:flex gap-8 lg:gap-6`}>
        {links.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={`${pathname === item.href ? styles.activeLink : ""}`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Desktop Buttons */}
      <div className="hidden min-[889.9px]:flex items-center gap-4 lg:gap-3">
        <Link href="/webinar" className={styles.bookButton}>
          <span className={styles.buttonText}>Book Webinar</span>
          <span className={styles.arrowCircle}>
            <ArrowUpRight className={styles.arrowIcon} />
          </span>
        </Link>
        <Link href="/login">
          <button className={styles.loginButton}>Login</button>
        </Link>
      </div>

      {/* Mobile Burger */}
      <div className="max-[889.9px]:flex hidden items-center">
        <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? (
            <X color="white" size={28} />
          ) : (
            <Menu color="white" size={28} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[rgb(39,29,113)] flex flex-col items-center py-4 gap-4 max-[889.9px]:flex hidden z-50 text-white">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${pathname === item.href ? styles.activeLink : ""}`}
            >
              {item.label}
            </Link>
          ))}

          <Link href="/webinar" className={styles.bookButton}>
            <span className={styles.buttonText}>Book Webinar</span>
            <span className={styles.arrowCircle}>
              <ArrowUpRight className={styles.arrowIcon} />
            </span>
          </Link>

          <Link href="/login">
            <button className={styles.loginButton}>Login</button>
          </Link>
        </div>
      )}
    </nav>
    
      {/* Hero Section */}
      <div className="container mx-auto px-6 text-center py-24 relative z-10">
        <span className={styles.heroBadge}>
  <Image src="/images/herobadge-icon.svg" alt="Icon" width={20} height={20} />
   Leading platform for Business Development
</span>

       <h1 className={styles.heroHeading}>
 Empowering and Transforming<br />
   Your Small Businesses To<br />
 Big Opportunities
</h1>
        <p className={styles.heroSubtext}>
          All-inclusive programs, classes, and coaching for successful
entrepreneurship.
        </p>

    <div className="flex justify-center items-center mt-6 font-[Manrope]">
      <div className="relative w-max flex flex-col sm:block gap-3">
        {/* Business Ideas */}
        <Link href="/contact" onClick={() => setActive("business")}>
          <div
            className={`rounded-full px-6 py-3 flex justify-start items-center w-[230px] sm:w-[380px] h-[56px] z-0 transition-all duration-300 border ${
              active === "business"
                ? "bg-[#00B2FF] text-white border-[#00B2FF] shadow-md"
                : "bg-white text-black border-gray-300"
            }`}
          >
            <span className="font-semibold text-left text-[20px] ml-4">
              Business ideas
            </span>
          </div>
        </Link>

        {/* Explore Our Services */}
        <Link href="/services" onClick={() => setActive("services")}>
          <button
            className={`w-[230px] sm:w-[250px] h-[56px] sm:absolute sm:top-0 sm:left-0 rounded-full font-semibold text-[18px] shadow-md flex justify-center items-center transition-all duration-300 transform sm:translate-x-3/4 ${
              active === "services"
                ? "bg-[#00B2FF] text-white hover:bg-[#009BE0]"
                : "bg-white text-black border border-gray-300 hover:bg-gray-100"
            }`}
          >
            Explore Our Services
          </button>
        </Link>
      </div>
    </div>

      </div>
    </header>
  );
}
