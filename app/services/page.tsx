"use client";
import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import styles from "./service.module.css";
import Link from "next/link";
import WhatsAppButton from "../components/WhatsAppButton";
import ChatbotPage from "../chatbot/page";
import { Handshake, Layers, Headphones } from "lucide-react";


export default function ServicesPage() {
  const services = [
    {
      title: "SPACE",
      slug: "space",
      desc: "Interactive and scalable learning platforms designed to make education engaging and accessible for all.",
      icon: "/images/space-img.jpg",
    },
    {
      title: "ELH (Entrepreneurial Learning Hub)",
      slug: "samagra-elh",
      desc: "We partner with educators to design impactful, inclusive, and learner-centric curriculums aligned with your goals.",
      icon: "/images/elh-img.jpg",
    },
    {
      title: "IPO Readiness",
      slug: "ipo-readiness",
      desc: "We help businesses prepare for a successful public listing through structured financial assessments, compliance support, documentation guidance, and strategic readiness planning to meet regulatory and market expectations.",
      icon: "/images/flagship2.jpg",
    },
    {
      title: "Business 360",
      slug: "business-360",
      desc: "We provide continuous professional development and training programs to help educators thrive in digital learning environments.",
      icon: "/images/flagship4.jpg",
    },
    {
      title: "Business Consultation",
      slug: "business-consultation",
      desc: "Focused, action-oriented business advisory to solve your key challenges in strategy, operations, sales, and systems—ensuring clarity, growth, and sustainable business performance.",
      icon: "/images/flagship5.jpg",
    },
    {
      title: "Employee Empowerment Program",
      slug: "EEP",
      desc: "From strategy to execution, we help institutions integrate technology for sustainable educational transformation.",
      icon: "/images/flagship7.jpg",
    },
    {
      title: "People Management Program",
      slug: "PMP",
      desc: "From strategy to execution, we help institutions integrate technology for sustainable educational transformation.",
      icon: "/images/flagship8.jpg",
    },
    {
      title: "Performance Review Mastery",
      slug: "performance-review-system-mastery",
      desc: "From strategy to execution, we help institutions integrate technology for sustainable educational transformation.",
      icon: "/images/flagship9.jpg",
    },
    {
      title: "Sales Reengineering",
      slug: "sales-reengineering",
      desc: "From strategy to execution, we help institutions integrate technology for sustainable educational transformation.",
      icon: "/images/flagship10.jpg",
    },
  ];

  const features = [
  {
    title: "Ethical Business",
    desc: "We blend pedagogy and technology to deliver next-generation learning experiences.",
    icon: <Handshake size={60} strokeWidth={1.5} />,
  },
  {
    title: "Implementation Oriented",
    desc: "Our analytics tools empower educators to make informed, outcome-oriented decisions.",
    icon: <Layers size={60} strokeWidth={1.5} />, 
  },
  {
    title: "Personalized Support",
    desc: "Our team provides continuous guidance from planning to post-launch optimization.",
    icon: <Headphones size={60} strokeWidth={1.5} />,
  },
];

  return (
    <>
      <Navbar />
      <main className={styles.servicesPage}>
        {/* Hero Section */}
        <section className={styles.heroSection}>
          <div className={styles.heroContainer}>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={styles.heroTitle}
            >
              Our Services
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className={styles.heroText}
            >
              We provide comprehensive solutions that empower educators, institutions, and learners
              to achieve more through innovation and collaboration.
            </motion.p>
          </div>
        </section>

        {/* Services Grid */}
        <section className={styles.servicesSection}>
          <h2 className={styles.sectionTitle}>What We Do</h2>
          <p className={styles.sectionSubtitle}>
            Explore our range of services crafted to enhance learning and teaching efficiency.
          </p>

          <div className={styles.servicesGrid}>
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={styles.serviceCard}
              >
                {/* Service Image (Full Image instead of small icon) */}
                <div className={styles.serviceImageWrapper}>
                  <Image
                    src={service.icon}
                    alt={service.title}
                    width={400}
                    height={250}
                    className={styles.serviceImage}
                  />
                </div>

                <div className={styles.serviceContent}>
                  <h3 className={styles.cardTitle}>{service.title}</h3>
                  <p className={styles.cardText}>{service.desc}</p>

                  {["ipo-readiness", "coaching-consulting", "performance-review-system-mastery", "sales-reengineering"].includes(
  service.slug
) ? (
  <div className={`${styles.learnMoreBtn} opacity-50 cursor-not-allowed`}>
    <span>Learn More</span>
    <span className={styles.iconCircle}>
      <ArrowUpRight size={16} />
    </span>
  </div>
) : (
  <Link
    href={service.slug === "space" ? "/space" : `/services/${service.slug}`}
    className={styles.learnMoreBtn}
  >
    <span>Learn More</span>
    <span className={styles.iconCircle}>
      <ArrowUpRight size={16} />
    </span>
  </Link>
)}



                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className={styles.featuresSection}>
  <h2 className={styles.sectionTitle}>Why Choose Us</h2>

  <div className={styles.featuresGrid}>
    {features.map((feature, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.1 }}
        className={styles.featureCard}
      >
        <div className={styles.iconWrapper}>{feature.icon}</div>

        <h4 className={styles.featureTitle}>{feature.title}</h4>
        <p className={styles.featureText}>{feature.desc}</p>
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
