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
import FloatingAssessmentCTA from "../components/FloatingAssessmentCTA";
import { link } from "fs";


export default function ServicesPage() {
  const services = [
    {
      title: "SPACE",
      slug: "space",
      desc: "Built exclusively for entrepreneurs who are serious about growth, scale, and taking their business to the next level.",
      icon: "/images/Space-logo.png",
    },
    {
      title: "BCH (Buisness Coaching Hub)",
      slug: "samagra-bch",
      desc: "BCH is an intensive one-year business coaching experience that builds and strengthens all six core business functions.",
      icon: "/images/BCH-logo.png",
    },
    {
      title: "IPO Readiness",
      slug: "IPO",
      desc: "Every SME can go for an IPO. The real question is - Is your company ready for the big leap? Think BIG and prepare your company for your IPO dream.",
      icon: "/images/IPO Readiness Logo-01.png",
    },
    {
      title: "Business 360",
      slug: "business-360",
      desc: "Business 360 is a comprehensive Mini MBA program designed specifically for entrepreneurs, founders, and business leaders who want a complete, 360-degree understanding of how a business truly works.",
      icon: "/images/BUSINESS 360 LOGO-01.png",
    },
    {
      title: "Customised Business Consultation",
      slug: "business-consultations",
      desc: " Confused about your business direction? Struggling to grow? Get personalised guidance and support to solve challenges and scale faster.",
      icon: "/images/Customised Business Consultation Logo-01.png",
    },
    {
      title: "Employee Empowerment Program",
      slug: "EEP",
      desc: "Designed to equip your team with skills, confidence, and decision-making authority to drive performance and business growth.",
      icon: "/images/EEP Logo.png",
    },
    {
      title: "People Management Program",
      slug: "PMP",
      desc: "Your business grows only as fast as your people. People Management is an essential skill for every entrepreneur. Learn how to effectively manage, engage, and lead your employees.",
      icon: "/images/PMP Logo.png",
    },
    {
      title: "Performance Review Mastery",
      slug: "performance-review-mastery",
      desc: "Our two day's program is designed to build a smarter performance review system that boosts employee performance and drives business growth.",
      icon: "/images/Performance Review Mastery Logo-01.png",
    },
    {
      title: "Sales Reengineering",
      slug: "sales-reengineering",
      desc: "This program is designed to re-engineer your sales, make your team more productive, and drive higher revenue.",
      icon: "/images/Sales Re-engineering Logo-01.png",
    },
    /*{
      title: "Customised Dashboard",
      slug: "customised-dashboard",
      desc: "Design and development of customised dashboards that provide real-time insights, KPIs, and actionable analytics tailored to your business needs.",
      icon: "", 
    },*/

    {
      title: "Psychometric Assessment",
      slug: "psychometric-test",
      desc: "We assess candidates on personality traits, cognitive abilities, behavioral patterns, emotional intelligence, and role fit, giving clear insights beyond surface-level evaluations.",
      icon: "/images/PT card Logo.png",
    },

    {
      title: "Business Assessment",
      type: "external",
      link: "https://beta-samagra.nerdience.com/sme-tool/", //external link
      desc: "Evaluate your SME across 6 critical business functions and receive actionable insights to drive growth",
      icon: "/images/",
    }
  ];

  const features = [
  {
    title: "Ethical Business",
    desc: "We empower entrepreneurs to build businesses that are ethical, sustainable, and future-ready.",
    icon: <Handshake size={60} strokeWidth={1.5} />,
  },
  {
    title: "Implementation Oriented",
    desc: "Our tools and templates are designed to make your learnings easy to implement in your business.",
    icon: <Layers size={60} strokeWidth={1.5} />, 
  },
  {
    title: "Personalized Support",
    desc: "Hands-on, customised support to accelerate your business growth through our expert consultation.",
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
              What We Do
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className={styles.heroText}
            >
             Explore our range of services crafted to enhance learning and teaching efficiency.
            </motion.p>
          </div>
        </section>

        {/* Services Grid */}
        <section className={styles.servicesSection}>
        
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
                  <h3 className={styles.cardTitle}>
  {service.title.includes("(")
    ? (
        <>
          {service.title.split("(")[0].trim()}
          <br />
          ({service.title.split("(")[1]}
        </>
      )
    : service.title}
</h3>

                  <p className={styles.cardText}>{service.desc}</p>

  {service.slug === "coaching-consulting" ? (
  <div className={`${styles.learnMoreBtn} opacity-50 cursor-not-allowed`}>
    <span>Learn More</span>
    <span className={styles.iconCircle}>
      <ArrowUpRight size={16} />
    </span>
  </div>
) : (
  <Link
    href={service.slug === "space" ? "/space"  : service.slug === "sales-reengineering"? 
      "services/sales-reengineering" :  service.type === "external"? service.link :`/services/${service.slug}`}
      target={service.type === "external" ? "_blank" : ""}
      rel={service.type === "external" ? "noopener noreferrer" : undefined}
    className={styles.learnMoreBtn}
  >
    <span>Learn More</span>
    <span className={styles.iconCircle}>
      <ArrowUpRight size={16} />
    </span>
  </Link>
)
}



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
      <FloatingAssessmentCTA />
      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}
