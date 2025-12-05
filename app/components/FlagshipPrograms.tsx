"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "../../styles/Home.module.css";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

// VALID for Framer Motion v10+
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};


const FlagshipPrograms = () => {
  return (
    <section className={styles.flagshipPrograms}>
      
      {/* Heading Animation */}
      <motion.h2
        className={styles.flagshipHeading}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        transition={{ delay: 0.1 }}
      >
        Our Flagship Programs
      </motion.h2>

      {/* Description Animation */}
      <motion.p
        className={styles.flagshipDescription}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        transition={{ delay: 0.2 }}
      >
        Join the session for your company and boosts your business 10x!
      </motion.p>

      <div className={styles.programsContainer}>

        {/* CARD 1 */}
        <motion.div
          className={styles.programCard}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.03 }}
        >
          {/*<h3 className={styles.programTitle}>SPACE Community</h3>*/}
          <Image
            src="/images/Space-logo.png"
            className={styles.programImage}
            alt="SPACE Community"
            width={200}
            height={250}
            priority
            sizes="(max-width: 600px) 180px, (max-width: 900px) 240px, 400px"
          />
          <p>Our Global, Premium, Growth-oriented Community of Entrepreneurs.</p>
          <Link href="/space">
            <span className={styles.btn}>
              Learn More
              <div className={styles.arrowCircle}>
                <ArrowUpRight className={styles.arrowIcon} />
              </div>
            </span>
          </Link>
        </motion.div>

        {/* CARD 2 */}
        <motion.div
          className={styles.programCard}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ delay: 0.45 }}
          whileHover={{ scale: 1.03 }}
        >
          {/*<h3 className={styles.programTitle}>ELH (Entrepreneurial Learning Hub)</h3>*/}
          <Image
            src="/images/ELH-logo.png"
            className={styles.programImage}
            alt="ELH"
            width={200}
            height={250}
            priority
            sizes="(max-width: 600px) 180px, (max-width: 900px) 240px, 400px"
          />
          <p>The Ultimate Learning Community for All Entrepreneurs.</p>
          <Link href="/services/samagra-elh">
            <span className={styles.btn}>
              Learn More
              <div className={styles.arrowCircle}>
                <ArrowUpRight className={styles.arrowIcon} />
              </div>
            </span>
          </Link>
        </motion.div>

        {/* CARD 3
        <motion.div
          className={styles.programCard}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.03 }}
        >
          {/*<h3 className={styles.programTitle}>Business 360</h3> 
         <Image
  src="/images/BUSINESS 360 LOGO-01.png"
  alt="Business 360"
  width={400}
  height={250}
  className={`${styles.programImage} ${styles.business360Img}`}
  sizes="(max-width: 600px) 90vw, (max-width: 1024px) 45vw, 400px"
/>


          <p>A Mini MBA Program for Entrepreneurs.</p>
          <Link href="/services/business-360">
            <span className={styles.btn}>
              Learn More
              <div className={styles.arrowCircle}>
                <ArrowUpRight className={styles.arrowIcon} />
              </div>
            </span>
          </Link>
        </motion.div> */}

        {/* CARD 4 
        <motion.div
          className={styles.programCard}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ delay: 0.75 }}
          whileHover={{ scale: 1.03 }}
        >
          {/*<h3 className={styles.programTitle}>Dedicated Business consultation</h3>
          <Image
            src="/images/EEP Logo.png"
            className={styles.programImage}
            alt="Employee Empowerment Program"
            width={400}
            height={250}
            sizes="(max-width: 600px) 90vw, (max-width: 1024px) 45vw, 400px"
          />
          <p>Customized Strategies for Next Level Business Growth.</p>
          <Link href="/services/EEP">
            <span className={styles.btn}>
              Learn More
              <div className={styles.arrowCircle}>
                <ArrowUpRight className={styles.arrowIcon} />
              </div>
            </span>
          </Link>
        </motion.div>*/}

      </div>

      {/* VIEW ALL BUTTON ANIMATION */}
      <motion.div
        className={styles.viewAllContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        transition={{ delay: 0.9 }}
      >
        <Link href="/services">
          <span className={styles.viewAll}>
            View All Services
            <div className={styles.viewAllArrowCircle}>
              <ArrowUpRight className={styles.viewAllArrowIcon} />
            </div>
          </span>
        </Link>
      </motion.div>

    </section>
  );
};

export default FlagshipPrograms;
