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
          <h1>ELH (Entrepreneurial Learning Hub)</h1>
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
          {["/images/elh1-img.jpg", "/images/elh2-img.jpg"].map((src, i) => (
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
          <h2>
Welcome to Samagra ELH – The Ultimate Learning Community for all Entrepreneurs!</h2>
          <p>
            At Samagra Entrepreneurial Learning Hub (ELH), we empower entrepreneurs with the knowledge, skills, and network they need to build a strong foundation for sustainable growth. This exclusive one-year membership program is meticulously designed to address the unique challenges of running a business, helping you transform your vision into reality.</p>
         
        </motion.section>

        {/* Audience Section */}
        <motion.section
          className={styles.features}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
            <h3>What Awaits You in Our 1-Year Membership Package?</h3>
          <h2>1. Weekly Online Training Sessions</h2>
         <ul>
            <li>Address your specific business challenges with actionable solutions.</li>
            <li>Enhance Growth: proven strategies to accelerate revenue and profitability in your business.</li>
            <li>Support entrepreneurs in developing their business with effective tools and goal-setting discussions.</li>
            <li>Master Core Business Functions:</li>
            <li>Sales: Boost your strategies to drive revenue.</li>
            <li>Marketing: Enhance your marketing strategies for effective marketing results.</li>
            <li>Human Resources: Build a high-performing, motivated team that drives your vision forward.</li>
            <li>Finance: Effective management techniques for financial stability.</li>
            <li>Systems & Processes: Streamline operations for efficiency and scalability</li>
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
          <h2>2. Yearly 2 Offline Training Programs</h2>
          <ul>
            <li><strong>Networking with Top Entrepreneurs:</strong> Share ideas, thoughts, experience, and  Connect with like-minded individuals, and build meaningful relationships within an elite community of entrepreneurs.
Gain hands-on insights and strategies to strengthen the foundation of your business.</li>
          </ul>
        </motion.section>

         <motion.section
          className={styles.features}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>3. Exclusive Learning through SAMAGRA App</h2>
          <ul>
            <li>On-Demand Access: Access recorded sessions anytime, anywhere to revisit key concepts and stay aligned with your goals.</li>
            <li>Practical Insights: Review lessons at your convenience and ensure you&apos;re always on track for success.</li>
          </ul>
        </motion.section>
      </main>
      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}
