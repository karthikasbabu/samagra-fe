"use client";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import '../../styles/footer.css';
import Link from "next/link";


export default function Footer() {
  return (
    <footer className="footer">
      {/* Background Blur */}
      <div className="footer-bg"></div>

      {/* Footer Grid */}
      <div className="footer-grid">
        {/* Column 1: Logo & Contact */}
        <div className="footer-columns">
        <div className="footer-logo-contact">
          <Link href="/" aria-label="Go to Home">
  <img src="/images/blue-logo.png" alt="Samagra Logo" className="logo" />
          </Link>
         <p><strong>Corporate Head Office:</strong> Kochi, Kerala, India.</p>
<p>
  <strong>Phone:</strong>
  <a href="tel:+919876543210">
    +91 98765 43210
  </a>
</p>

<p>
  <strong>WhatsApp:</strong>
  <a
    href="https://wa.me/919876543210"
    target="_blank"
    rel="noopener noreferrer"
   
  >
    +91 98765 43210
  </a>
</p>

<p>
  <strong>Email:</strong>
  <a
    href="mailto:hello@samagralearning.com"
   
  >
    hello@samagralearning.com
  </a>
</p>


        </div>

        {/* Column 2: Quick Links */}
<div className="footer-column">
  <h3>Quick Links</h3>
  <ul>
   <li>
  <Link href="/">
    Home
  </Link>
</li>
    <li><Link href="/services">
    Services
  </Link></li>
    <li><Link href="/webinar">
    Webinars
  </Link></li>
   
    
  </ul>
</div>

{/* Column 3: Others */}
<div className="footer-column">
  <h3>Discover</h3>
  <ul>
     <li><Link href="/about">
    About Us
  </Link></li>
  <li><Link href="/contact">
    Contact Us
  </Link></li>
      <li>
    <Link href="/TermsAndConditions" className="navLink">
      Terms and Conditions
    </Link>
  </li>
    <li>
    <Link href="/PrivacyPolicy" className="navLink">
      Privacy Policy
    </Link>
  </li>
   
  </ul>
</div>

{/* Column 4: About Us */}
<div className="footer-column">
  <h3>Resources</h3>
  <ul>
    <li><Link href="/gallery" className="navLink">Gallery</Link></li>
    <li><Link href="/blog" className="navLink">Blog</Link></li>
    <li><Link href="/books" className="navLink">Books</Link></li>
  </ul>
</div>
</div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
       <p>
  © 2025 Samagra Learning. All Rights Reserved. Designed By{" "}
  <a
    href="https://nerdience.com"
    target="_blank"
    rel="noopener noreferrer"
    style={{ color: "#071b8f", fontWeight: 600, textDecoration: "none" }}
  >
    Nerdience.com
  </a>
</p>


       <div className="footer-socials">
      <a
        href="https://www.instagram.com/madhubhaskaranofficial/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
      >
        <FaInstagram />
      </a>

      <a
        href="https://www.facebook.com/madhubhaskaranofficial"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
      >
        <FaFacebook />
      </a>

      <a
        href="https://www.linkedin.com/in/madhubhaskaran/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
      >
        <FaLinkedin />
      </a>

      <a
        href="https://www.youtube.com/c/madhubhaskaran"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
      >
        <FaYoutube />
      </a>
    </div>
      </div>
    </footer>
  );
}
