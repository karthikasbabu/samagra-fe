"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import styles from "../../styles/Home.module.css";
import { ArrowUpRight, Menu, X } from "lucide-react";
import BlurText from "@/components/ui/shadcn-io/blur-text";
import { getAssessmentUrl } from "@/app/config";

export default function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const pathname = usePathname();
  const [showAssessmentPopup, setShowAssessmentPopup] = useState(false);


const [isDesktop, setIsDesktop] = useState(false);
const [assessmentUrl, setAssessmentUrl] = useState("");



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
useEffect(() => {
  setAssessmentUrl(getAssessmentUrl());
}, []);

useEffect(() => {
  if (!loading) {
    const hasSeenPopup = sessionStorage.getItem("assessmentPopupSeen");

    if (!hasSeenPopup) {
      setShowAssessmentPopup(true);
      sessionStorage.setItem("assessmentPopupSeen", "true");
    }
  }
}, [loading]);


useEffect(() => {
  if (window.innerWidth >= 1024) {
    setIsDesktop(true);
  }
}, []);

// Desktop-only auto slide rotation
useEffect(() => {
  const interval = setInterval(() => {
    setCurrentSlide((prev) => (prev + 1) % 3);
  }, 5000);

  return () => clearInterval(interval);
}, []);




  const links = [
    { href: "/", label: "Home" },
      

    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
   {
  href: "/space",
  label: (
    <span className="flex items-center h-[28px] p-0 m-0 leading-none">
      <Image
        src="/images/Space-logo.png"
        width={85}
        height={28}
        alt="SPACE"
        className={`object-contain ${styles.spaceLogo}`}
      />
    </span>
  ),
  isImage: true,
},
    { href: "/contact", label: "Contact Us" },
    
    //{ href: "/books", label: "Books" },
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


      <header className="relative h-screen w-full overflow-hidden">

{showAssessmentPopup && (
  <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 px-4">
    <div className="bg-white max-w-md w-full rounded-2xl p-6 relative shadow-xl animate-fadeIn">

      {/* Close button */}
      <button
        onClick={() => setShowAssessmentPopup(false)}
        className="absolute top-3 right-3 text-gray-500 hover:text-black"
        aria-label="Close popup"
      >
        ✕
      </button>

      {/* Content */}
      <h2 className="text-xl font-semibold text-[#04016C] mb-3">
        Assess Your Business Health Now!
      </h2>

      <p className="text-gray-600 mb-6">
        Take our <strong>SME Business Diagnosis Assessment</strong> and get
        a detailed report with insights, strengths, and improvement areas.
      </p>

      {/* CTA */}
      {assessmentUrl && (
  <a
    href={assessmentUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center justify-center w-full rounded-lg bg-[#04016C] text-white py-3 font-medium hover:bg-[#03014f] transition"
  >
    Start Free Assessment
    <ArrowUpRight className="ml-2" size={18} />
  </a>
)}

    </div>
  </div>
)}


      {/* BACKGROUND CAROUSEL */}
<div className={styles.heroCarousel}>
{/* Slide 1 — VIDEO */}
<div
  className={`${styles.heroSlide} ${
    currentSlide === 0 ? styles.activeSlide : ""
  }`}
>
  <video
    autoPlay
    loop
    muted
    playsInline
    preload="auto"
    poster="/images/poster-image.webp"
    className={styles.heroMedia}
  >
    {/* DESKTOP */}
    <source
      src="/videos/home-video1.mp4"
      type="video/mp4"
      media="(min-width: 1024px)"
    />

    {/* MOBILE */}
    <source
      src="/videos/hero-video-mobile.mp4"
      type="video/mp4"
      media="(max-width: 1023px)"
    />

    {/* SAFETY FALLBACK */}
    <source
      src="/videos/hero-video-mobile.mp4"
      type="video/mp4"
    />
  </video>
</div>



  {/* Slide 2 — IMAGE */}

<div className={`${styles.heroSlide} ${currentSlide === 1 ? styles.activeSlide : ""}`}>
  <Image
    src={isDesktop ? "/images/space-carousel.jpg" : "/images/space-mobile.jpg"}
    alt="Slide 2"
    fill
    className={styles.heroMedia}
    sizes="100vw"
    priority={!isDesktop}
  />
</div>




{/* Slide 3 */}

<div className={`${styles.heroSlide} ${currentSlide === 2 ? styles.activeSlide : ""}`}>
  <Image
    src={isDesktop ? "/images/bch-carousel.jpg" : "/images/bch-mobile.jpg"}
    alt="Slide 3"
    fill
    className={styles.heroMedia}
    sizes="100vw"
  />
</div>





  {/* DOT INDICATORS */}
  <div className={styles.heroDots}>
    {[0, 1, 2].map((i) => (
      <span
        key={i}
        onClick={() => setCurrentSlide(i)}
        className={`${styles.heroDot} ${
          currentSlide === i ? styles.activeDot : ""
        }`}
      ></span>
    ))}
  </div>
</div>


        {/* NAVBAR */}
        <nav className={styles.heroNavbar}>
          <Link
            href="/"
            className={`${styles.logoContainer} flex-shrink-0`}
            aria-label="Go to Home"
          >
            <Image
              src="/images/blue-logo.png"
              alt="Samagra Logo"
              width={200}
              height={260}
              priority
              className={styles.logo}
            />
          </Link>

         <ul className={`${styles.homeNav} hidden min-[890px]:flex gap-8 lg:gap-6`}>
  {links.map((item) => (
   <li
  key={item.href}
  className={`flex items-center ${
    item.isImage ? styles.spaceItem : ""
  }`}
>
  <Link
    href={item.href}
    className={`${pathname === item.href ? styles.activeLink : ""} ${
      item.isImage ? styles.spaceLink : ""
    } flex items-center`}
  >
    {item.isImage ? (
      <span className={styles.spaceWrapper}>{item.label}</span>
    ) : (
      item.label
    )}
  </Link>
</li>


  ))}
</ul>


          <div className="hidden min-[888.9px]:flex items-center">
            <Link href="/webinar" aria-label="Open Webinar Page" className={styles.bookButton}>
              <span className={styles.buttonText}>Book Webinar</span>
              <span className={styles.arrowCircle}>
                <ArrowUpRight className={styles.arrowIcon} />
              </span>
            </Link>
          </div>

          <div className="max-[888.9px]:flex hidden items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X color="#04016C" size={28} /> : <Menu color="#04016C" size={28} />}
            </button>
          </div>

          {isMenuOpen && (
  <div className="absolute top-full left-0 w-full bg-white flex flex-col items-center py-4 gap-4 max-[887.9px]:flex hidden z-50 text-[#04016C]">
    
    {links.map((item) => (
      <Link
        key={item.href}
        href={item.href}
        className={`
          ${pathname === item.href ? styles.activeLink : ""}
          ${styles.mobileMenuLink} flex items-center gap-2
        `}
      >
        {item.isImage ? (
          <span className="flex items-center">
            {item.label}
          </span>
        ) : (
          item.label
        )}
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


        {/* HERO CONTENT — ONLY for slide 1 */}
{currentSlide === 0 && (
  <div
    className={`${isMenuOpen ? "opacity-0 pointer-events-none" : "opacity-100 pointer-events-auto"} 
      transition-all duration-300 absolute inset-0 flex flex-col items-center justify-center px-6 text-center z-20`}
  >


    <div className="w-full flex flex-col items-left justify-left text-left px-4 mt-6">

      <h1 className={`${styles.heroHeading} text-left`}>
        <div className="block w-full">
          <BlurText text="Empowering and Transforming" animateBy="words" direction="top" delay={400} className="inline-block" />
        </div>

        <div className="block w-full">
          <BlurText text="Your Small Businesses To" animateBy="words" direction="top" delay={500} className="inline-block" />
        </div>

        <div className="block w-full">
          <BlurText text="Big Opportunities" animateBy="words" direction="top" delay={600} className="inline-block text-[#00A9FF]" />
        </div>
      </h1>

      <div className={`${styles.heroSubtext} mt-4`}>
  <BlurText
    text="All-inclusive programs, classes, and coaching designed for successful entrepreneurship."
    animateBy="words"
    direction="top"
    delay={320}
    className="inline-block"
  />
</div>

    </div>
  </div>
)}


      </header>
    </>
  );
}
