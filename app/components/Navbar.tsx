"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import styles from "../../styles/navbar.module.css";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className={`${styles.navbar} mx-auto flex flex-wrap justify-between items-center px-4 md:px-6 py-4 relative`}>

      {/* Logo */}
      <div className={`${styles.logoContainer} flex-shrink-0`}>
        <img
          src="/images/white-logo.png"
          alt="Samagra Logo"
          className={styles.logo}
        />
      </div>

      {/* Desktop Links */}
      <ul className={`${styles.homeNav} hidden min-[890px]:flex gap-8 lg:gap-6`}>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/services">Services</Link></li>
        <li><Link href="/contact">Contact Us</Link></li>
        <li><Link href="/books">Books</Link></li>
        <li><Link href="/gallery">Gallery</Link></li>
        <li><Link href="/blog">Blog</Link></li>
      </ul>

      {/* Desktop Buttons */}
      <div className="hidden min-[890px]:flex items-center gap-4 lg:gap-3">
        <button className={styles.bookButton}>
          <span className={styles.buttonText}>Book Webinar</span>
          <span className={styles.arrowCircle}>
            <ArrowUpRight className={styles.arrowIcon} />
          </span>
        </button>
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
        <div className="absolute top-full left-0 w-full bg-[rgb(39,29,113)] flex flex-col items-center py-4 gap-4 max-[889.9px]:flex z-50 text-white">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact Us</Link>
          <Link href="/books">Books</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/blog">Blog</Link>
          <button className={styles.bookButton}>
            <span className={styles.buttonText}>Book Webinar</span>
            <span className={styles.arrowCircle}>
              <ArrowUpRight className={styles.arrowIcon} />
            </span>
          </button>

          <Link href="/login">
      <button className={styles.loginButton}>Login</button>
    </Link>
        </div>
      )}
    </nav>
  );
}
