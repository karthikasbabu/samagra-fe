"use client";
import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import Image from "next/image";
import { motion } from "framer-motion";
import styles from "./about.module.css";
import WhatsAppButton from "../components/WhatsAppButton";
import ChatbotPage from "../chatbot/page";
import { useState, useEffect } from "react";


export default function AboutPage() {
  const images: string[] = [
  "/images/madhu-1.jpg",
  "/images/madhu-2.jpg",
  "/images/madhu-3.jpg",
  "/images/madhu-4.jpg",
  "/images/madhu-5.jpg",
  "/images/madhu-6.jpg",
  "/images/madhu-7.jpg",
  "/images/madhu-8.jpg",
];

const [index, setIndex] = useState<number>(0);
const [isPaused, setIsPaused] = useState<boolean>(false);
// Auto scroll carousel every 3 seconds
useEffect(() => {
  if (isPaused) return;  // stop auto-scroll on hover

  const interval = setInterval(() => {
    setIndex((prev) => (prev + 1) % images.length);
  }, 3000);

  return () => clearInterval(interval);
}, [isPaused, images.length]);



  return (

    
    <>
      <Navbar />

      <main className={styles.aboutPage}>
        
        {/* Hero Section */}
        <section className={styles.heroSection}>
          
          <div className={styles.heroContainer}>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={styles.heroTitle}
            >
              About Us
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className={styles.heroText}
            >
              Empowering learners and institutions through innovative, inclusive, and
              data-driven education solutions.
            </motion.p>
          </div>
        </section>
        

        {/* Who We Are */}
        <section className={styles.whoWeAre}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <Image
              src="/images/about.jpg"
              alt="Our Team"
              width={600}
              height={400}
              priority
              className={styles.teamImage}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className={styles.sectionTitle}>Who We Are</h2>
            <p className={styles.sectionText}>
             Samagra Progressive Learning Solutions Private Ltd is the vision of Madhu Bhaskaran, a renowned Business Strategist and Business Coach dedicated to transforming the entrepreneurial landscape.
            </p>
            <p className={styles.sectionText}>
             We exist to create total transformation in the lives of entrepreneurs lives of entrepreneurs by crafting world-class products and programs that would help, support and guide them to take their life and business to the next level. We believe that having a strong purpose and working on it tirelessly brings results.
            </p>
          </motion.div>
        </section>

        {/* DIRECTORS SECTION */}
<section className={styles.directorsSection}>
  <div className={styles.directorsInner}>
  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
    className={styles.sectionTitle}
  >
    Meet Our Directors
  </motion.h2>

  <div className={styles.directorsGrid}>
    {[
      { name: "Madhu Bhaskaran", role: "Managing Director", img: "/images/madhu-image.jpg" },
      { name: "Sherly Madhu", role: "Associate Director", img: "/images/sherly-image.jpg" }
    ].map((person, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: i * 0.15 }}
        whileHover={{ scale: 1.05 }}
        viewport={{ once: true, amount: 0.3 }}
        className={styles.directorCard}
      >
        <Image
          src={person.img}
          alt={person.name}
          width={300}
          height={300}
          className={styles.directorImage}
        />
        <h3 className={styles.directorName}>{person.name}</h3>
        <p className={styles.directorRole}>{person.role}</p>
      </motion.div>
    ))}
  </div>
  </div>
</section>

     {/* 🌟 New Section - Madhu Bhaskaran */}
<section className={styles.madhuSection}>
  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className={styles.sectionTitle}
  >
    About Madhu Bhaskaran
  </motion.h2>

  {/*  Center Mode Carousel */}
<div className={styles.singleCarousel} onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
  
  {/* Left Arrow */}
  <button
    className={styles.arrowLeft}
    onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
  >
    ❮
  </button>

  {/* Image */}
 <motion.img
  key={index}
  src={images[index]}
  alt={`Slide-${index}`}
  className={styles.carouselImage}
  initial={{ opacity: 0, x: 40 }}
  animate={{ opacity: 1, x: 0 }}
  whileHover={{ scale: 1.05 }}   // ⭐ hover zoom effect
  transition={{ duration: 0.5 }}
/>


  {/* Right Arrow */}
  <button
    className={styles.arrowRight}
    onClick={() => setIndex((i) => (i + 1) % images.length)}
  >
    ❯
  </button>

  {/* Dot Indicators */}
  <div className={styles.dots}>
    {images.map((_, i) => (
      <span
        key={i}
        className={`${styles.dot} ${i === index ? styles.activeDot : ""}`}
        onClick={() => setIndex(i)}
      />
    ))}
  </div>
</div>


</section>

{/* CORE VALUES SECTION */}
<section className={styles.coreValuesSection}>
  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
    className={styles.sectionTitle}
  >
    Our Core Values
  </motion.h2>

  <div className={styles.valuesGrid}>
    {[
      { title: "Empowering People"},
      { title: "Continuous Learning"},
      { title: "Commitment"},
      { title: "Passion"},
      { title: "Integrity "},
     
    ].map((value, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: i * 0.1 }}
        viewport={{ once: true, amount: 0.3 }}
        className={styles.valueCard}
      >
        <h3 className={styles.valueTitle}>{value.title}</h3>

      </motion.div>
    ))}
  </div>
</section>



        {/* Mission & Vision */}
        <section className={styles.missionVisionSection}>
          <div className={styles.missionVisionGrid}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h3 className={styles.subHeading}>OUR CORE PURPOSE</h3>
              <p className={styles.sectionText}>
                To creative Meaningful, progressive and value driven leaders by providing tools and strategies to unleash their immense potential
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              <h3 className={styles.subHeading}>OUR WORK CULTURE</h3>
              <p className={styles.sectionText}>
               We provide comfortable and collaborative work atmosphere to the employees that allows them to perform with all their capabilities, builds extreme compassion and, commitment to the organization
              </p>
            </motion.div>
          </div>
        </section>

        {/* Team Section */}
        <section className={styles.teamSection}>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={styles.sectionTitle}
          >
            Meet Our Team
          </motion.h2>

          <div className={styles.teamGrid}>
            {[
              { name: "Dhanya Vishnu", role: "Operations Manager", img: "/images/dhanya.jpg" },
              { name: "Judy Babychan", role: "Assistant Manager (Finance)", img: "/images/judy.jpg" },
              { name: "Krishnendu", role: "Assistant Manager (Content & Research)", img: "/images/krishnendu.jpg" },
              { name: "Sonali Prince", role: "Assistant Manager (Sales & Strategy)", img: "/images/sonali.jpg" },
              { name: "Vishnu", role: "Data Analyst", img: "/images/vishnu.jpg" },
            ].map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={styles.teamCard}
              >
                <Image
                  src={member.img}
                  alt={member.name}
                  width={200}
                  height={200}
                  className={styles.teamImageRound}
                />
                <h4 className={styles.teamName}>{member.name}</h4>
                <p className={styles.teamRole}>{member.role}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}
