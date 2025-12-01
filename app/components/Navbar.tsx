"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation"; // ✅ import this
import { Menu, X, ArrowUpRight } from "lucide-react";
import styles from "../../styles/navbar.module.css";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname(); // ✅ current route path

  return (
    <nav className={`${styles.navbar} mx-auto flex flex-wrap justify-between items-center px-4 md:px-6 py-4 relative`}>
      {/* Logo */}
      <Link href="/" aria-label="Go to Home" className={`${styles.logoContainer} flex-shrink-0`}>
  <img
    src="/images/white-logo.png"
    alt="Samagra Logo"
    className={styles.logo}
  />
</Link>


      {/* Desktop Links */}
      <ul className={`${styles.homeNav} hidden min-[890px]:flex gap-8 lg:gap-6`}>
        {[
          { href: "/", label: "Home" },
          
          { href: "/about", label: "About" },
          { href: "/services", label: "Services" },
            {
            href: "/space",
            label: (
              <span className="inline-flex items-center h-[28px]">
               <Image
  src="/images/Space-logo.png"
  width={85}
  height={28}
  alt="SPACE"
 className={`${styles.spaceLogo} object-contain`}

/>
              </span>
            ),
            isImage: true,
          },
          { href: "/contact", label: "Contact Us" },
          //{ href: "/books", label: "Books" },
          { href: "/gallery", label: "Gallery" },
          { href: "/blog", label: "Blog" },
        ].map((item) => (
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
      <div className="hidden min-[890px]:flex items-center gap-4 lg:gap-3">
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
        <div className="absolute top-full left-0 w-full bg-[rgb(39,29,113)] flex flex-col items-center py-4 gap-4 max-[889.9px]:flex z-50 text-white">
          {[
            { href: "/", label: "Home" },
           
            { href: "/about", label: "About" },
            { href: "/services", label: "Services" },
             {
  href: "/space",
  label: (
    <span className={styles.spaceLogoMobileWrapper}>
      <Image
        src="/images/Space-logo.png"
        width={65}
        height={28}
        alt="SPACE"
        className={`object-contain ${styles.spaceLogoMobile}`}
      />
    </span>
  )
},
            { href: "/contact", label: "Contact Us" },
            //{ href: "/books", label: "Books" },
            { href: "/gallery", label: "Gallery" },
            { href: "/blog", label: "Blog" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${pathname === item.href ? styles.activeLink : ""}`}
            >
              {item.label}
            </Link>
          ))}

          <Link href="/webinar"  aria-label="Open Webinar Page" className={styles.bookButton}>
            <span className={styles.buttonText}>Book Webinar</span>
            <span className={styles.arrowCircle}>
              <ArrowUpRight className={styles.arrowIcon} />
            </span>
          </Link>

          
        </div>
      )}
    </nav>
  );
}
