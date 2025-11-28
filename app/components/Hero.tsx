"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import styles from "../../styles/Home.module.css";
import { ArrowUpRight, Menu, X } from "lucide-react";
import PuffLoader from "react-spinners/PuffLoader";
import BlurText from "@/components/ui/shadcn-io/blur-text";



export default function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();

  // Show loader for minimum time (avoid blink)
  useEffect(() => {
  const hasVisited = sessionStorage.getItem("homeLoaded");

  if (hasVisited) {
    // Already visited → skip loader
    setLoading(false);
  } else {
    // First visit → show loader
    sessionStorage.setItem("homeLoaded", "true");

    const timer = setTimeout(() => {
      setLoading(false);
    }, 800); // Minimum loader time

    return () => clearTimeout(timer);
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
   
   {loading && (
  <div className={styles.heroLoader}>
    <img src="/images/favicon.png" alt="Loading..." className={styles.logoLoader} />
  </div>
)}

      <header className="relative min-h-screen overflow-hidden">

        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="/videos/home-video1.mp4" type="video/mp4" />
        </video>

        {/* NAVBAR */}
        <nav className="mx-auto flex flex-wrap justify-between items-center px-4 md:px-6 py-4 relative z-20">
          <Link
            href="/"
            className={`${styles.logoContainer} flex-shrink-0`}
            aria-label="Go to Home"
          >
            <Image
              src="/images/white-logo.png"
              alt="Samagra Logo"
              width={800}
              height={260}
              priority
              className={styles.logo}
            />
          </Link>

          <ul className={`${styles.homeNav} hidden min-[890px]:flex gap-8 lg:gap-6`}>
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={pathname === item.href ? styles.activeLink : ""}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden min-[889.9px]:flex items-center">
            <Link href="/webinar" className={styles.bookButton}>
              <span className={styles.buttonText}>Book Webinar</span>
              <span className={styles.arrowCircle}>
                <ArrowUpRight className={styles.arrowIcon} />
              </span>
            </Link>
          </div>

          <div className="max-[889.9px]:flex hidden items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X color="white" size={28} /> : <Menu color="white" size={28} />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="absolute top-full left-0 w-full bg-[rgb(39,29,113)] flex flex-col items-center py-4 gap-4 max-[889.9px]:flex hidden z-50 text-white">
              {links.map((item) => (
  <Link
    key={item.href}
    href={item.href}
    className={`
      ${pathname === item.href ? styles.activeLink : ""}
      ${styles.mobileMenuLink}
    `}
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
            </div>
          )}
        </nav>

        {/* HERO CONTENT */}
        <div
  className={`${isMenuOpen ? "opacity-0 pointer-events-none" : "opacity-100 pointer-events-auto"} 
    transition-all duration-300 container mx-auto px-6 text-center py-24 relative z-20`}
>
  <span className={styles.heroBadge}>
  <Image src="/images/herobadge-icon.svg" width={20} height={20} alt="icon" />

  <span className={styles.badgeTextAnimated}>
    {"Leading platform for Business Development".split("").map((char, i) => (
      <span key={i} className={styles.char} style={{ animationDelay: `${i * 0.06}s` }}>
        {char === " " ? "\u00A0" : char}
      </span>
    ))}
  </span>
</span>




<div className="w-full flex flex-col items-center justify-center text-center px-4 mt-6">

  <h1 className={`${styles.heroHeading} text-center`}>

  <div className="block w-full">
    <BlurText
      text="Empowering and Transforming"
      animateBy="words"
      direction="top"
      delay={400}     // ⬅ slower
      className="inline-block"
    />
  </div>

  <div className="block w-full">
    <BlurText
      text="Your Small Businesses To"
      animateBy="words"
      direction="top"
      delay={500}     // ⬅ slower
      className="inline-block"
    />
  </div>

  <div className="block w-full">
    <BlurText
      text="Big Opportunities"
      animateBy="words"
      direction="top"
      delay={600}     // ⬅ slower
      className="inline-block"
    />
  </div>

</h1>


  <div className={`${styles.heroSubtext} text-center mt-4`}>
    <BlurText
      text="All-inclusive programs, classes, and coaching for successful entrepreneurship."
      animateBy="words"
      direction="top"
      delay={320}
      className="inline-block"
    />
  </div>

</div>





</div>

      </header>
    </>
  );
}
