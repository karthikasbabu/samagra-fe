"use client";
import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import React from "react";
import styles from "./privacy.module.css";
import ChatbotPage from "../chatbot/page";
import WhatsAppButton from "../components/WhatsAppButton";

export default function PrivacyPolicy() {
  return (
    <>
    <Navbar />
        <div className={styles.privacyPage}>
      <header className={styles.header}>
        <h1>Privacy Policy</h1>
        <p className={styles.subHeading}>
          Learn how we collect, use, and safeguard your personal information.
        </p>
      </header>

      <div className={styles.content}>
        <section>
          <h2>1. Introduction</h2>
          <p>
            Your privacy is important to us. This Privacy Policy explains how we collect, use,
            and protect your information when you use our website and services.
          </p>
        </section>

        <section>
          <h2>2. Information We Collect</h2>
          <ul>
            <li>Personal information such as name, email address, and phone number.</li>
            <li>Transaction and payment details when you make a purchase.</li>
            <li>Usage data including pages visited, time spent, and browser type.</li>
          </ul>
        </section>

        <section>
          <h2>3. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Provide, maintain, and improve our services.</li>
            <li>Communicate with you about orders, updates, and offers.</li>
            <li>Ensure security and prevent fraudulent activity.</li>
          </ul>
        </section>

        <section>
          <h2>4. Data Protection</h2>
          <p>
            We implement industry-standard security measures to protect your personal data from
            unauthorized access, alteration, or disclosure.
          </p>
        </section>

        <section>
          <h2>5. Cookies</h2>
          <p>
            Our website uses cookies to enhance user experience and analyze site traffic.
            You can choose to disable cookies through your browser settings.
          </p>
        </section>

        <section>
          <h2>6. Your Rights</h2>
          <p>
            You have the right to access, modify, or delete your personal data. To exercise these rights,
            please contact us through our support email.
          </p>
        </section>

        <section>
          <h2>7. Updates to This Policy</h2>
          <p>
            We may update this Privacy Policy periodically. The updated version will be posted on this page
            with the revised effective date.
          </p>
        </section>

        <section>
          <h2>8. Contact Us</h2>
          <p>
            If you have any questions or concerns regarding this Privacy Policy, please contact us at:  
            <strong> support@yourstore.com</strong>
          </p>
        </section>
      </div>
    </div>
    <WhatsAppButton />
    <ChatbotPage />
    <Footer />
    </>
  );
}
