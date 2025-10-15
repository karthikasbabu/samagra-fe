"use client";
import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import styles from "./service.module.css";

export default function ServicesPage() {
  const services = [
    {
      title: "Space community",
      desc: "Interactive and scalable learning platforms designed to make education engaging and accessible for all.",
      icon: "/images/service-elearning.svg",
    },
    {
      title: "samagra ELH",
      desc: "We partner with educators to design impactful, inclusive, and learner-centric curriculums aligned with your goals.",
      icon: "/images/service-curriculum.svg",
    },
    {
      title: "Business To The Next Level",
      desc: "Track learner progress with real-time dashboards and data insights that empower better educational outcomes.",
      icon: "/images/service-analytics.svg",
    },
    {
      title: "Business 360",
      desc: "We provide continuous professional development and training programs to help educators thrive in digital learning environments.",
      icon: "/images/service-training.svg",
    },
    {
      title: "Starter Business 360",
      desc: "Our creative team crafts multimedia learning content, combining design, pedagogy, and technology.",
      icon: "/images/service-content.svg",
    },
    {
      title: "Business Coaching",
      desc: "From strategy to execution, we help institutions integrate technology for sustainable educational transformation.",
      icon: "/images/service-consulting.svg",
    },
    {
      title: "Customised HR Consultation",
      desc: "From strategy to execution, we help institutions integrate technology for sustainable educational transformation.",
      icon: "/images/service-consulting.svg",
    },
    {
      title: "Business Finance Optimization",
      desc: "From strategy to execution, we help institutions integrate technology for sustainable educational transformation.",
      icon: "/images/service-consulting.svg",
    },
    {
      title: "Person-Driven to System-Driven",
      desc: "From strategy to execution, we help institutions integrate technology for sustainable educational transformation.",
      icon: "/images/service-consulting.svg",
    },
    {
      title: "Employee Empowerment Program",
      desc: "From strategy to execution, we help institutions integrate technology for sustainable educational transformation.",
      icon: "/images/service-consulting.svg",
    },
    {
      title: "People Management Program",
      desc: "From strategy to execution, we help institutions integrate technology for sustainable educational transformation.",
      icon: "/images/service-consulting.svg",
    },
    {
      title: "Sales Re-engineering",
      desc: "From strategy to execution, we help institutions integrate technology for sustainable educational transformation.",
      icon: "/images/service-consulting.svg",
    },
  ];

  const features = [
    {
      title: "Innovative Approach",
      desc: "We blend pedagogy and technology to deliver next-generation learning experiences.",
      img: "/images/feature-innovation.svg",
    },
    {
      title: "Data-Driven Decisions",
      desc: "Our analytics tools empower educators to make informed, outcome-oriented decisions.",
      img: "/images/feature-data.svg",
    },
    {
      title: "Personalized Support",
      desc: "Our team provides continuous guidance from planning to post-launch optimization.",
      img: "/images/feature-support.svg",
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
      <Image
        src={service.icon}
        alt={service.title}
        width={80}
        height={80}
        className={styles.serviceIcon}
      />
      <h3 className={styles.cardTitle}>{service.title}</h3>
      <p className={styles.cardText}>{service.desc}</p>

<a href="#" className={styles.learnMoreBtn}>
  <span>Learn More</span>
  <span className={styles.iconCircle}>
    <ArrowUpRight size={16} />
  </span>
</a>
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
              <Image
                src={feature.img}
                alt={feature.title}
                width={80}
                height={80}
                className={styles.featureIcon}
              />
              <h4 className={styles.featureTitle}>{feature.title}</h4>
              <p className={styles.featureText}>{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
     <Footer />
        </>
  );
}
