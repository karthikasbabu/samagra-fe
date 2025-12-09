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
      <div className={styles.secondHeading}>
        <h2>Payment & Refund Policy </h2>
      </div>
      <div className={styles.content}>
        <section>
          <h2>1. Payment Policy</h2>
          <p>
            All payments made through Razorpay for our programs, workshops, or 
training sessions are considered final and non-refundable. 
Customers are requested to carefully review the program details, 
schedules, and eligibility before making the payment. 
          </p>
        </section>

        <section>
          <h2>2. Refund Policy</h2>
          <p>We follow a strict No Refund Policy. 
Once a seat is booked and payment is confirmed, the amount will not be 
refunded under any circumstances.</p>
        </section>

        <section>
          <h2>3. Rescheduling / Batch Transfer</h2>
          <p>
            If a customer is unable to attend the registered batch, we offer the flexibility 
to transfer the seat to the next upcoming batch of the same program. 
Requests for rescheduling must be made at least 7 days prior to the start of 
the program to secure a seat in the next batch. 
Batch transfer is subject to seat availability and confirmation from our team. 
          </p>
        </section>

        <section>
          <h2>4. Substitution</h2>
          <p>
           Customers may nominate a substitute participant to attend the same batch. 
Such requests must be communicated at least 3 days before the program 
start date. 
          </p>
        </section>

        <section>
          <h2>5. Program Changes</h2>
          <p>
            We reserve the right to postpone, reschedule, or make changes to the 
program due to unforeseen circumstances. 
In such cases, the customer&apos;s seat will be automatically transferred to the 
next available batch. 
          </p>
        </section>

        <section>
          <p><strong>
            Website is operated by : Samagra Progressive Learning solutions Private Limited </strong>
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
