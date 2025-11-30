"use client";
import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import Image from "next/image";
import { motion } from "framer-motion";
import styles from "./about.module.css";
import WhatsAppButton from "../components/WhatsAppButton";
import ChatbotPage from "../chatbot/page";

export default function AboutPage() {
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
              We are a team of educators, designers, and technologists passionate about transforming
              learning. Our platform combines innovation, empathy, and insight to create meaningful
              learning experiences that adapt to each individual’s needs.
            </p>
            <p className={styles.sectionText}>
              Since our inception, we’ve partnered with institutions and organizations to enhance
              learning outcomes, promote inclusivity, and ensure scalable educational impact.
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

  <motion.h3
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.1, duration: 0.5 }}
    className={styles.subHeading}
  >
    Founder of Samagra Progressive Learning Solutions Pvt Ltd
  </motion.h3>
  <p className={styles.sectionText}>
   Aim to create a sense of total revamping in the lives of entrepreneurs by crafting world-class products and programs that would help, support and guide them to take their life and business to the next level.
  </p>

  <motion.h3
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2, duration: 0.5 }}
    className={styles.subHeading}
  >
    Founder of Space
  </motion.h3>
  <p className={styles.sectionText}>
    Global, Premium, Collaborative Growth-oriented Community of Entrepreneurs.
  </p>

  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3, duration: 0.5 }}
  >
    <h3 className={styles.subHeading}>Proficiency & Expertise in Training</h3>
    <p className={styles.sectionText}>
      Spanned an impressive <strong>32 years</strong> imparting knowledge and expertise to more than 2,00,000 individuals hailing from various backgrounds.
    </p>
  </motion.div>
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3, duration: 0.5 }}
  >
    <h3 className={styles.subHeading}>Academic & Professional Endorsements</h3>
    <ul>
      <li>MHRM (Master of Human Resource Management)</li>
      <li>PG Diploma in Organisational Development</li>
      <li>ICF (International Coaching Federation)</li>
      <li>Certification in Marketing by the University of Edinburgh</li>
      <li>Certified International Firewalk Instructor Trained by Peggy Dylan - Mother of Firewalk</li>
      <li>Certified NLP Practitioner</li>
      <li>Certified International Yoga Teacher</li>
      <li>Certified Hypnotherapist</li>
    </ul>
  </motion.div>
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3, duration: 0.5 }}
  >
    <h3 className={styles.subHeading}>Author of 3 Bestselling Books</h3>
   <ul>
    <li>Benefits of Failure</li>
    <li>Failure to Success</li>
    <li>Decision Making</li>
   </ul>
  </motion.div>
   <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3, duration: 0.5 }}
  >
    <h3 className={styles.subHeading}>Columns</h3>
   <ul>
    <li>Wrote Columns (Vazhi Vilakku) for Malayala Manorama Metro - Kannur edition</li>
    <li>Wrote Columns Vyavasayam Magazine (Industrial Magazine by KSSIA)</li>
   </ul>
  </motion.div>
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3, duration: 0.5 }}
  >
    <h3 className={styles.subHeading}>Social Media Influencer</h3>
    <p className={styles.sectionText}>
     Most viewed Malayalam and Tamil Motivational Speaker. More than 80 million views and 11,00,000+ subscribers in both YouTube channels.
    </p>
  </motion.div>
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
      { title: "Integrity", text: "We uphold honesty, transparency, and ethical practices in everything we do." },
      { title: "Innovation", text: "We embrace new ideas, technology, and creativity to drive meaningful change." },
      { title: "Empathy", text: "We understand people deeply, ensuring our solutions are human-centric." },
      { title: "Excellence", text: "We strive for the highest standards in our work, delivery, and support." },
      { title: "Growth Mindset", text: "We believe progress comes from continuous learning and improvement." },
      { title: "Inclusivity", text: "We ensure opportunities are accessible to every learner and entrepreneur." }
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
        <p className={styles.valueText}>{value.text}</p>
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
              <h3 className={styles.subHeading}>Our Mission</h3>
              <p className={styles.sectionText}>
                To make learning more accessible, engaging, and effective through technology-driven
                approaches and personalized experiences.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              <h3 className={styles.subHeading}>Our Vision</h3>
              <p className={styles.sectionText}>
                To build a world where every learner has the tools and opportunities to unlock their
                full potential—regardless of background or circumstance.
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
