"use client";
import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import Image from "next/image";
import { motion } from "framer-motion";
import styles from "./about.module.css";
import WhatsAppButton from "../components/WhatsAppButton";
import ChatbotPage from "../chatbot/page";
import { useState, useEffect } from "react";
import { GiFist } from "react-icons/gi";
import { FiThumbsUp, FiHeart, FiShield } from "react-icons/fi";
import { BiBookOpen } from "react-icons/bi";
import FloatingAssessmentCTA from "../components/FloatingAssessmentCTA";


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
  }, 1000);

  return () => clearInterval(interval);
}, [isPaused, images.length]);



  return (

    
    <>
      <Navbar />

     <div className="w-full bg-[#EAEAEA] py-26">
      {/* TOP SECTION */}
<section className="text-center py-16 px-4 bg-[#EAEAEA]">
<motion.h1
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, ease: "easeOut" }}
  viewport={{ once: true }}
  className="text-6xl font-semibold text-[#002B6B]"
>
  About Us
</motion.h1>

<motion.p
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
  viewport={{ once: true }}
  className="max-w-2xl mx-auto mt-4 text-gray-700 text-lg"
>
  Empowering learners and institutions through innovative, inclusive,
  and data-driven education solutions.
</motion.p>

</section>
{/* IMAGES SECTION */}
<section className={`${styles.imagesSection} w-full flex justify-center bg-[#ffff] py-20 px-4`}>
   <div className={`${styles.gradientWrapper} relative flex items-center justify-center gap-106 px-8 py-8 rounded-[80px]`}>
     
     {/* LEFT IMAGE */}
     <div className="rounded-[80px] overflow-hidden w-[470px] h-[360px] z-[1] flex-shrink-0">
       <Image src="/images/about1.jpg" alt="about image 1" width={470} height={360} className="w-full h-full object-cover" />
     </div>

     {/* CENTER IMAGE */}
     <div className={`${styles.centerCard} rounded-[60px] overflow-hidden w-[360px] h-[520px] absolute z-[2] shadow-xl`}>
       <Image
  src="/images/about2.jpg"
  alt="about image 2"
  width={360}
  height={520}
  quality={100}
  sizes="(max-width: 480px) 90vw, (max-width: 1024px) 80vw, 360px"
  className="w-full h-full object-cover"
/>

     </div>

     {/* RIGHT IMAGE */}
     <div className="rounded-[40px] overflow-hidden w-[470px] h-[360px] z-[1] flex-shrink-0">
       <Image src="/images/about3.jpg" alt="about image 3" width={470} height={360} className="w-full h-full object-cover" />
     </div>

   </div>
</section>





{/* WHO WE ARE */}
 <section className="py-16 px-10 max-w-6xl mx-auto  grid grid-cols-1 md:grid-cols-2 gap-10">
 {/* LEFT TITLE */}
 <div>
<h2 className="text-8xl font-bold leading-[92px] text-[#1A237E]">
 Who <br /> We Are
</h2>
 </div>

{/* RIGHT PARAGRAPH */}
<div className="text-gray-900 text-lg leading-7">
<p>
 Samagra Progressive Learning Solutions Private Ltd is the vision of
Madhu Bhaskaran, a renowned Business Strategist and Business
Coach dedicated to transforming the entrepreneurial landscape.
</p>

<p className="mt-6">
 We exist to create total transformation in the lives of entrepreneurs
lives of entrepreneurs by crafting world-class products and
programs that would help, support and guide them to take their life
and business to the next level. We believe that having a strong
purpose and working on it tirelessly brings results.
</p>
</div>
</section>
</div>

        {/* DIRECTORS SECTION */}
<section className={styles.directorsSection}>
  <div className={styles.directorsInner}>
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
  className={styles.directorTitleWrapper}
>
  <h2 className={styles.meetText}>Meet</h2>
  <h2 className={styles.directorsText}>Our Directors</h2>
</motion.div>


  {/*  Center Mode Carousel */}
{/* Directors Carousel */}
<div
  className={styles.singleCarousel}
  onMouseEnter={() => setIsPaused(true)}
  onMouseLeave={() => setIsPaused(false)}
>
  <div className={styles.carouselTrack}>
    
    {/* Previous Slide */}
     <img
    src={images[(index - 1 + images.length) % images.length]}
    className={`${styles.sideImage} ${styles.sideImageLeft}`}
  />

    {/* Active Slide */}
    <img
      src={images[index]}
      className={styles.activeImage}
    />

    {/* Next Slide */}
    <img
    src={images[(index + 1) % images.length]}
    className={`${styles.sideImage} ${styles.sideImageRight}`}
  />

  </div>

  {/* Dots */}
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

<section className="w-full flex justify-center py-20 px-6">
  <div
    className={`
      ${styles.sherlySectionWrapper} 
      relative max-w-6xl w-full bg-[#E5E5E5] rounded-[60px] 
      py-20 px-10 grid grid-cols-1 md:grid-cols-2 gap-6 overflow-visible
    `}
  >

    {/* LEFT TEXT */}
    <div className={`${styles.sherlyText} z-[2]`}>
      <h2 className="text-[3.4rem] leading-[3rem] font-[500] text-[#1A237E]">
        Sherly<br />Madhu
      </h2>

      <p className="text-[1.1rem] font-semibold text-[#333] mt-2">
        Associate Director
      </p>

      <p className="text-[1rem] text-[#444] leading-6 mt-6 max-w-[480px]">
        Sherly Madhu is the Soul of Samagra; a dynamic lady with
        a decade-plus experience in the Media sector. She has
        worked with leading Media Houses like Jai Hind TV as a
        Lead Anchor and has produced high-quality news
        contents and business shows. Now she is an entrepreneur
        in the fashion field.
      </p>
    </div>

    {/* RIGHT IMAGE */}
    <div className={`${styles.sherlyImageContainer} relative flex justify-end items-start h-full`}>
      <div
        className={`
          ${styles.sherlyImageWrapper} 
          absolute right-[-20px] top-[-60px] bottom-[-200px] 
          w-[350px] md:w-[420px] rounded-[60px] overflow-hidden shadow-xl z-[3]
        `}
      >
        <Image
          src="/images/sherly-image.jpg"
          alt="Sherly Madhu"
          width={420}
          height={600}
          className="w-full h-full object-cover"
        />
      </div>
    </div>

  </div>
</section>






  </div>
</section>


{/* CORE PURPOSE SECTION */}
<section className={styles.corePurposeSection}>
  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
    className={styles.sectionTitle}
  >
    Our Core Purpose
  </motion.h2>

  <motion.p
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
    className={styles.purposeText}
  >
    “ To create Meaningful, progressive and value driven leaders by
    providing tools and strategies to unleash their immense potential. ”
  </motion.p>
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

  <div className={styles.valuesWrapper}>

    {/* TOP ROW — 3 CARDS */}
    <div className={styles.valuesRow}>
      {[
        { title: "Empowering People", icon: <GiFist className={styles.icon} /> },
        { title: "Continuous Learning", icon: <BiBookOpen className={styles.icon} /> },
        { title: "Commitment", icon: <FiThumbsUp className={styles.icon} /> },
      ].map((value, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.1 }}
          viewport={{ once: true, amount: 0.3 }}
          className={styles.valueCard}
        >
          {value.icon}
          <h3 className={styles.valueTitle}>{value.title}</h3>
        </motion.div>
      ))}
    </div>

    {/* BOTTOM ROW — 2 CARDS */}
    <div className={styles.valuesRowBottom}>
      {[
        { title: "Passion", icon: <FiHeart className={styles.icon} /> },
        { title: "Integrity", icon: <FiShield className={styles.icon} /> },
      ].map((value, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.1 }}
          viewport={{ once: true, amount: 0.3 }}
          className={styles.valueCard}
        >
          {value.icon}
          <h3 className={styles.valueTitle}>{value.title}</h3>
        </motion.div>
      ))}
    </div>

  </div>

</section>





    <section className={styles.teamSection}>
  
  {/* Heading */}
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}
    className={styles.teamTitleWrapper}
  >
    <h2 className={styles.teamTitleTop}>Meet</h2>
    <h2 className={styles.teamTitleBottom}>Our Leaders</h2>
  </motion.div>

  {/* Cards */}
  <div className={styles.teamGridWrapper}>

    {/* ROW 1 — 3 cards */}
    <div className={styles.teamRow}>
      {[
        { name: "Dhanya Vishnu", role: "Operations Manager", img: "/images/dhanya1.jpg", description: "Leads operational excellence by ensuring smooth execution of programs and team coordination." },
        { name: "Judy Babychan", role: "Asst.Manager (Finance)", img: "/images/judy1.jpg", description: "Leads operational excellence by ensuring smooth execution of programs and team coordination." },
        { name: "Krishnendu Ramakrishnan", role: "Asst.Manager (Content & Research)", img: "/images/krishnendu1.jpg", description: "Leads operational excellence by ensuring smooth execution of programs and team coordination." }
      ].map((member, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className={styles.teamCard}
        >
          <div className={styles.imageCircle}>
            <Image src={member.img} alt={member.name} width={200} height={200} />
          </div>
          <h4 className={styles.teamName}>{member.name}</h4>
          <p className={styles.teamRole}>{member.role}</p>
          <p className={styles.teamDescription}>
  {member.description}
</p>

          <div className={styles.teamdot}></div>
        </motion.div>
      ))}
    </div>

    {/* ROW 2 — 2 cards */}
    <div className={styles.teamRowBottom}>
      {[
        { name: "Sonali Prince", role: "Asst.Manager (Sales & Strategy)", img: "/images/sonali1.JPG", description: "Leads operational excellence by ensuring smooth execution of programs and team coordination." },
        { name: "Vishnu G Nath", role: "Data Analyst", img: "/images/vishnu1.jpg", description: "Analyzes data to provide insights and support decision-making processes." }
      ].map((member, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className={styles.teamCard}
        >
          <div className={styles.imageCircle}>
            <Image src={member.img} alt={member.name} width={200} height={200} />
          </div>
          <h4 className={styles.teamName}>{member.name}</h4>
          <p className={styles.teamRole}>{member.role}</p>
          <div className={styles.teamdot}></div>
        </motion.div>
      ))}
    </div>

  </div>
</section>

      <FloatingAssessmentCTA />
      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}
