"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import styles from "../../styles/Home.module.css";
import { ArrowUpRight, Menu, X } from "lucide-react";

export default function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [active, setActive] = useState("services");
  const [loading, setLoading] = useState(true); // Loader state
  const pathname = usePathname();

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
    <>
      {/* 🔵 Full-Screen Loader */}
      {loading && (
  <>
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-[#212178] z-[9999]">
      <div className="samagra-loader">
        <span>S</span>
        <span>A</span>
        <span>M</span>
        <span>A</span>
        <span>G</span>
        <span>R</span>
        <span>A</span>
      </div>
    </div>

    <style jsx>{`
      .samagra-loader {
        display: flex;
        gap: 8px;
      }

      .samagra-loader span {
        font-size: 36px;
        font-weight: 800;
        color: #00B0EE;
        animation: bounce 1.2s infinite ease-in-out;
      }

      .samagra-loader span:nth-child(1) { animation-delay: 0s; }
      .samagra-loader span:nth-child(2) { animation-delay: 0.1s; }
      .samagra-loader span:nth-child(3) { animation-delay: 0.2s; }
      .samagra-loader span:nth-child(4) { animation-delay: 0.3s; }
      .samagra-loader span:nth-child(5) { animation-delay: 0.4s; }
      .samagra-loader span:nth-child(6) { animation-delay: 0.5s; }
      .samagra-loader span:nth-child(7) { animation-delay: 0.6s; }

      @keyframes bounce {
        0%, 100% {
          transform: translateY(0);
          opacity: 0.6;
        }
        50% {
          transform: translateY(-12px);
          opacity: 1;
        }
      }
    `}</style>
  </>
)}


      <header
        className={`relative min-h-screen overflow-hidden transition-opacity duration-700 ${
          loading ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* 🎬 Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setLoading(false)}
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          <source src="/videos/home-video1.mp4" type="video/mp4" />
        </video>

        {/* Navbar */}
        <nav className="mx-auto flex flex-wrap justify-between items-center px-4 md:px-6 py-4 relative">
          {/* Logo */}
          <Link href="/" className={`${styles.logoContainer} flex-shrink-0`}>
            <img
              src="/images/white-logo.png"
              alt="Samagra Logo"
              className={`${styles.logo} block w-[140px] md:w-[160px] lg:w-[180px]`}
              loading="lazy"
            />
          </Link>

          {/* Desktop Links */}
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
              {isMenuOpen ? <X color="white" size={28} /> : <Menu color="white" size={28} />}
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
            Empowering and Transforming
            <br />
            Your Small Businesses To
            <br />
            Big Opportunities
          </h1>

          <p className={styles.heroSubtext}>
            All-inclusive programs, classes, and coaching for successful entrepreneurship.
          </p>

          {/* Toggle Buttons Section */}
          <div className="flex justify-center items-center mt-10 font-[Manrope]">
            <div className="relative bg-white border border-gray-300 rounded-full flex items-center w-[380px] h-[56px] overflow-hidden shadow-md">
              {/* Sliding background indicator */}
              <div
                className={`absolute top-0 left-0 h-full w-1/2 bg-[#00B2FF] rounded-full transition-transform duration-500 ease-in-out ${
                  active === "services" ? "translate-x-full" : "translate-x-0"
                }`}
              ></div>

              {/* Business Ideas */}
              <Link href="/contact" className="flex-1 h-full">
                <button
                  onClick={() => setActive("business")}
                  className={`relative w-full h-full rounded-full text-[18px] font-semibold transition-all duration-300 z-10 ${
                    active === "business" ? "text-white" : "text-black hover:text-[#00B2FF]"
                  }`}
                >
                  Business ideas
                </button>
              </Link>

              {/* Explore Our Services */}
              <Link href="/services" className="flex-1 h-full">
                <button
                  onClick={() => setActive("services")}
                  className={`relative w-full h-full rounded-full text-[18px] font-semibold transition-all duration-300 z-10 ${
                    active === "services" ? "text-white" : "text-black hover:text-[#00B2FF]"
                  }`}
                >
                Explore Our Services
                </button>
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
