"use client";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import '../../styles/footer.css';
import Link from "next/link";
import Image from "next/image";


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
            <Image
    src="/images/white-logo.png"
    alt="Samagra Logo"
    width={800}      // real dimensions of your PNG
    height={160}     // real dimensions of your PNG
    loading="lazy"   // footer → load when needed
    quality={100}
    className="footer-logo"
            />
</Link>

         <p><strong>Corporate Head Office:</strong> Kochi, Kerala, India.</p>
<p>
  <strong>Phone:</strong>
  <a href="tel:+919288021551" aria-label="Call +91 9288021551">
    +91 9288021551
  </a>
</p>

<p>
  <strong>WhatsApp:</strong>
  <a
    href="https://wa.me/919288021552"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp with +91 9288021552"
  >
   +91 9288021552
  </a>
</p>

<p>
  <strong>Email:</strong>
  <a
    href="mailto:hello@samagralearning.com"
    aria-label="Send email to info@samagralearning.com"
  >
    info@samagralearning.com
  </a>
</p>
        </div>

        {/* Column 2: Quick Links */}
<div className="footer-column">
  <h3>Quick Links</h3>
  <ul>
   <li>
  <Link href="/" aria-label="Go to Home">
    Home
  </Link>
</li>
    <li><Link href="/services" aria-label="View Services">
    Services
  </Link></li>
    <li><Link href="/webinar" aria-label="View Webinars">
    Webinars
  </Link></li>
   
    
  </ul>
</div>

{/* Column 3: Others */}
<div className="footer-column">
  <h3>Discover</h3>
  <ul>
     <li><Link href="/about" aria-label="About Us">
    About Us
  </Link></li>
  <li><Link href="/contact" aria-label="Contact Us">
    Contact Us
  </Link></li>
      <li>
    <Link href="/TermsAndConditions" className="navLink" aria-label="View Terms and Conditions">
      Terms and Conditions
    </Link>
  </li>
    <li>
    <Link href="/PrivacyPolicy" className="navLink" aria-label="View Privacy Policy">
      Privacy Policy
    </Link>
  </li>
   
  </ul>
</div>

{/* Column 4: About Us */}
<div className="footer-column">
  <h3>Resources</h3>
  <ul>
    <li><Link href="/gallery" className="navLink" aria-label="View Gallery">Gallery</Link></li>
    <li><Link href="/blog" className="navLink" aria-label="View Blog">Blog</Link></li>
    <li><Link href="/books" className="navLink" aria-label="View Books">Books</Link></li>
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
    aria-label="Visit Nerdience.com"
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
