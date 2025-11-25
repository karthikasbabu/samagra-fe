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

 useEffect(() => {
  const alreadyLoaded = sessionStorage.getItem("heroLoaded");

  if (alreadyLoaded) {
    // Skip showing loader
    setLoading(false);
  } else {
    // First time page load → show loader until video loads
    sessionStorage.setItem("heroLoaded", "true");
  }
}, []);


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
      {/* 🔵 Full-Screen Loader 
     


 {loading && (
  <>
    <div className="fixed inset-0 flex items-center justify-center bg-[#212178] z-[9999]">
      <div className="progress-loader"></div>
    </div>

    <style jsx>{`
      .progress-loader {
        width: 120px;
        height: 20px;
        -webkit-mask: radial-gradient(circle closest-side, #000 94%, #0000) left/20% 100%;
        background: linear-gradient(#00b0ee 0 0) left/0% 100% no-repeat #ddd;
        animation: l17 2s infinite steps(6);
        border-radius: 6px;
      }

      @keyframes l17 {
        100% {
          background-size: 120% 100%;
        }
      }
    `}</style>
  </>
)} */}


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
  preload="metadata"
  onCanPlayThrough={() => {
  const alreadyLoaded = sessionStorage.getItem("heroLoaded");
  if (!alreadyLoaded) {
    setLoading(false);
  }
}}
  className="absolute top-0 left-0 w-full h-full object-cover z-0"
  src="/videos/home-video1.mp4"
>
</video>

        {/* Navbar */}
        <nav className="mx-auto flex flex-wrap justify-between items-center px-4 md:px-6 py-4 relative">
          {/* Logo */}
          <Link href="/" className={`${styles.logoContainer} flex-shrink-0`} aria-label="Go to Home">
            <Image
  src="/images/white-logo.png"
  alt="Samagra Logo"
  width={800}
  height={260}
  priority
  className={`${styles.logo}`}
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
            <Link href="/webinar" aria-label="Open Webinar Page" className={styles.bookButton}>
              <span className={styles.buttonText}>Book Webinar</span>
              <span className={styles.arrowCircle}>
                <ArrowUpRight className={styles.arrowIcon} />
              </span>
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

              <Link href="/webinar" aria-label="Open Webinar Page" className={styles.bookButton}>
                <span className={styles.buttonText}>Book Webinar</span>
                <span className={styles.arrowCircle}>
                  <ArrowUpRight className={styles.arrowIcon} />
                </span>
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
          
        </div>
      </header>
    </>
  );
}
