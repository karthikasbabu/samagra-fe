"use client";
import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import React from "react";
import { motion } from "framer-motion";
import styles from "./terms.module.css";
import ChatbotPage from "../chatbot/page";
import WhatsAppButton from "../components/WhatsAppButton";

const TermsAndConditions = () => {
  return (
    <>
    <Navbar />
    <div className={styles.termsPage}>
      {/* Header Section */}
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1>Terms & Conditions</h1>
        <p className={styles.subHeading}>
          Please read these terms carefully before using our services.
        </p>
      </motion.div>

      {/* Content Section */}
      <div className={styles.content}>
        <section>
          <h2>1. Introduction</h2>
          <p>
            Welcome to our website. By accessing or using our services, you agree
            to be bound by these Terms and Conditions. If you do not agree, you
            may not use our services.
          </p>
        </section>

        <section>
          <h2>2. User Responsibilities</h2>
          <ul>
            <li>
              You must use our services only for lawful purposes and in accordance
              with these Terms.
            </li>
            <li>
              You agree not to use our platform to transmit any harmful or illegal
              content.
            </li>
            <li>
              You are responsible for maintaining the confidentiality of your
              account credentials.
            </li>
          </ul>
        </section>

        <section>
          <h2>3. Intellectual Property</h2>
          <p>
            All content, logos, graphics, and code are the property of our company
            and are protected by intellectual property laws. Unauthorized use is
            prohibited.
          </p>
        </section>

        <section>
          <h2>4. Limitation of Liability</h2>
          <p>
            We are not liable for any indirect, incidental, or consequential
            damages arising from your use of the service or inability to use it.
          </p>
        </section>

        <section>
          <h2>5. Termination</h2>
          <p>
            We reserve the right to terminate or suspend your account at any time,
            without prior notice, for any violation of these Terms.
          </p>
        </section>

        <section>
          <h2>6. Changes to Terms</h2>
          <p>
            We may revise these Terms at any time by updating this page. It is
            your responsibility to review them periodically for any changes.
          </p>
        </section>

        <section>
          <h2>7. Contact Us</h2>
          <p>
            If you have any questions about these Terms, please contact us at{" "}
            <a href="mailto:support@example.com" aria-label="Send email to support@example.com">support@example.com</a>.
          </p>
        </section>
      </div>
    </div>
    <WhatsAppButton />
    <ChatbotPage />
    <Footer />
    </>
  );
};

export default TermsAndConditions;
