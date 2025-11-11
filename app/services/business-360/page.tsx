"use client";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Image from "next/image";
import { motion } from "framer-motion";
import styles from "../serviceDetail.module.css";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import ChatbotPage from "@/app/chatbot/page";

export default function SpaceCommunityPage() {
  return (
    <>
      <Navbar />
      <main className={styles.serviceDetail}>
        {/* Hero/Header */}
        <motion.section
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>Business 360</h1>
          <h2 className={styles.subHeading}>Global Entrepreneurial Community</h2>
        </motion.section>

        {/* Image Gallery */}
        <motion.section
          className={styles.gallery}
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
        >
          {["/images/services-img.jpg", "/images/flagship1.jpg"].map((src, i) => (
            <motion.div
              key={i}
              className={styles.galleryImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <Image src={src} alt={`elh image ${i + 1}`} width={600} height={400} />
            </motion.div>
          ))}
        </motion.section>

        {/* Intro / Key Overview */}
        <motion.section
          className={styles.features}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>BUSINESS 360-A MINI MBA COURSE</h2>
          <p>BUSINESS 360 offers a comprehensive approach to business management, empowering you to drive revenue, optimize operations, and achieve lasting success. This 6 Months of MINI MBA COURSE is designed to elevate your business to new heights of growth and profitability.</p>  
        </motion.section>

        {/* Audience Section */}
        <motion.section
          className={styles.features}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          
          <h2>Explaining in detail the important 12 PILLARS FOR BUSINESS SUCCESS</h2>
         <ul className={styles.twoColumnList}>
  <li>Entrepreneur Mindset</li>
  <li>Business idea/ Market Research</li>
  <li>Business Plan & Model</li>
  <li>Foundation- Core purpose, values, & strategy</li>
  <li>Marketing</li>
  <li>Sales management</li>
  <li>Customer service</li>
  <li>HR and People management</li>
  <li>System and Process</li>
  <li>Operational efficiency</li>
  <li>Finance</li>
  <li>Growth to the next level</li>
</ul>

        </motion.section>

        {/* Benefits Section */}
        <motion.section
          className={styles.features}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <ul><li><h2>Are you drained by daily business operations?</h2></li>
          <li><h2>Struggling with employee management?</h2></li>
          <li><h2>Facing financial challenges?</h2></li>
          <li><h2>Dreaming of growth?</h2></li>
          </ul>
          <p>
     Experience our MINI MBA COURSE, a comprehensive workshop series spanning 12 sessions over six months. Each month, participants will engage in two consecutive days of learning, with sessions running from 10 am to 6 pm on both days.
          </p>
        </motion.section>

         <motion.section
          className={styles.features}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>WHAT YOU WILL GET IN 6 MONTHS?</h2>
          <ul>
            <li>12 OFFLINE WORKSHOP SESSIONS!</li>
            <li>20+ TOOLS & TEMPLATES to Implement LEARNINGS!</li>
            <li>12 DIGITAL HANDOUTS for Easy Learning!</li>
          </ul>
        </motion.section>
      </main>
      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}
