// components/Hero.tsx
import Link from "next/link";
import styles from '../../styles/Home.module.css'
import { ArrowUpRight } from "lucide-react"

export default function Hero() {
  return (
    <header className="relative bg-gradient-to-b from-[#7B61EB] via-[#a78bfa] to-white">
      {/* Navbar */}
      <nav className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <div className={styles.logoContainer}>
        <img src="/images/white-logo.png" alt="Samagra Logo" className={styles.logo} />
      </div>


        {/* Links */}
        <ul className={styles.homeNav}>
  <li><Link href="/">Home</Link></li>
  <li><Link href="/about">About</Link></li>
  <li><Link href="/services">Services</Link></li>
  <li><Link href="/contact">Contact Us</Link></li>
  <li><Link href="/books">Books</Link></li>
  <li><Link href="/more">More</Link></li>
</ul>


        {/* Buttons */}
        <div className="flex items-center gap-4">
 
<button className={styles.bookButton}>
  <span className={styles.buttonText}>Book Webinar</span>
  <span className={styles.arrowCircle}>
    <ArrowUpRight className={styles.arrowIcon} />
  </span>
</button>


          <button className={styles.loginButton}>
  Login
</button>

        </div>
      </nav>

      {/* Hero Section */}
      <div className="container mx-auto px-6 text-center py-24">
        {/* Badge */}
        <span className={styles.heroBadge}>
  Your #1 Platform for Business Development
</span>

        {/* Heading */}
       <h1 className={styles.heroHeading}>
  Transform Your <br />
  Business, Leadership & Life <br />
  with Samagra
</h1>


        {/* Subtext */}
       <p className={styles.heroSubtext}>
  Expert-led webinars, programs, and coaching designed for <br />
  entrepreneurs & leaders.
</p>


        {/* Buttons */}
        <div className="flex justify-center gap-4">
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
