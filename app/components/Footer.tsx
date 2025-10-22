"use client";
import Image from "next/image";
import { FaInstagram, FaTelegramPlane, FaTiktok, FaYoutube } from "react-icons/fa";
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
  <img src="/images/blue-logo.png" alt="Samagra Logo" className="logo" />


         <p><strong>Corporate Head Office:</strong> Kochi, Kerala, India.</p>
<p><strong>Phone:</strong> +91 98765 43210</p>
<p><strong>WhatsApp:</strong> +91 98765 43210</p>
<p><strong>Email:</strong> hello@samagralearning.com</p>

        </div>

        {/* Column 2: Quick Links */}
<div className="footer-column">
  <h3>Quick Links</h3>
  <ul>
    <li>Home</li>
    <li>Programs</li>
    <li>Webinars</li>
    <li>Community</li>
    <li>Contact Us</li>
  </ul>
</div>

{/* Column 3: Others */}
<div className="footer-column">
  <h3>Others</h3>
  <ul>
    <li>How it works</li>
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
    <li>About Us</li>
  </ul>
</div>

{/* Column 4: About Us */}
<div className="footer-column">
  <h3>About us</h3>
  <ul>
    <li>Company milestone</li>
    <li>Web mail</li>
    <li>Board of Directors</li>
    <li>Senior Management</li>
  </ul>
</div>
</div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>© 2025 Samagra Learning. All Rights Reserved.</p>

        <div className="footer-socials">
          <FaInstagram />
          <FaTelegramPlane />
          <FaTiktok />
          <FaYoutube />
        </div>
      </div>
    </footer>
  );
}
