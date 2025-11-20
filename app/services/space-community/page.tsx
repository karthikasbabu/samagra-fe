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
          <h1>Samagra PACE – SPACE</h1>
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
          {["/images/space-img1.jpg", "/images/space-img2.jpg"].map((src, i) => (
            <motion.div
              key={i}
              className={styles.galleryImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <Image src={src} alt={`Space Community Image ${i + 1}`} width={600} height={400} />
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
          <h2>
SPACE is a growth-oriented, premium, collaborative learning global community of entrepreneurs</h2>
          <p>
            Samagra PACE i.e SPACE popularly known as is one of the Flagship Products from Samagra progressive learning solutions is one of its kind exclusive entrepreneur community.
          </p>
          <p>
            Currently, entrepreneurs from 10 Cr to 2200 Cr are a part of this community spread over 9 countries across the world. As an extension of our journey to amplify the wisdom and knowledge of SPACE and its esteemed members, we launched our new batch SPACE V2 in 2024.
          </p>
        </motion.section>

        {/* Audience Section */}
        <motion.section
          className={styles.features}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
            <h3>
&quot;SPACE is a Bridge between Conventional Business and New Age Business and has a balanced approach to integrate the Best of both works&quot;- Madhu Bhaskaran.</h3>
          <h2>Why SPACE? - 5 Reasons</h2>
         <ul>
            <li>To develop Growth Thinking</li>
            <li>To create Collaborative Learning</li>
            <li>To create Global Perspective in Business</li>
            <li>To learn continuously</li>
            <li>To create an ethical and &apos;People First&apos; organization</li>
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
          <h2>
What You Will Get in 1 Year for SPACE 5.0 Members
(SPACE 5.0 - Entitlements)</h2>
          <ul>
            <li>Full day Offline Business Training in March at Kochi & Dubai</li>
            <li>Offline Core Team Training at Kochi and Dubai (Spacer+2 core team members)</li>
            <li>A 5 Days Trip in June (Cost not inclusive of membership)</li>
            <li>Full day Offline Business Training in June at Tour location</li>
            <li>Full day program for Family (Spacer and Spouse only) in August at Kochi</li>
            <li>Residential Annual program in a 5 Star Hotel in December at Kochi</li>
            <li>A new App for Spacers</li>
            <li>Every Wednesday 7pm (IST) Zoom Online sessions (Recordings available in App)</li>
            <li>STG (Space Trust Group) for Execution Support and Review</li>
            <li>Best Entrepreneur Award and Best STG Award - 1 lakh cash awards for each</li>
            <li><strong>SPACE = Total 50+ Learning Interventions in 1 Year.</strong></li>
          </ul>
        </motion.section>
      </main>
      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}
