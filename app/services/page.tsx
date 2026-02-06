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
  type Service = {
    title: string;
    slug: string;
    icon: string;
    desc?: string;
    type?: string;
    link?: string;
  };

  const services: Service[] = [
    {
      title: "SPACE",
      slug: "space",
      icon: "/images/Space-logo.png",
    },
    {
      title: "BCH (Buisness Coaching Hub)",
      slug: "samagra-bch",
      icon: "/images/BCH-logo.png",
    },
    {
      title: "IPO Readiness",
      slug: "IPO",
      icon: "/images/IPO Readiness Logo-01.png",
    },
    {
      title: "Business 360",
      slug: "samagra-360",
      desc: "Business 360 is a comprehensive Mini MBA program designed specifically for entrepreneurs, founders, and business leaders who want a complete, 360-degree understanding of how a business truly works.",
      icon: "/images/BUSINESS 360 LOGO-01.png",
    },
    {
      title: "Sales Reengineering",
      slug: "sales-reengineering",
      icon: "/images/Sales Re-engineering Logo-01.png",
    },
    
    {
      title: "Performance Review Mastery",
      slug: "performance-review-mastery",
      icon: "/images/Performance Review Mastery Logo-01.png",
    },
    
    {
      title: " Business Consultation",
      slug: "business-consultations",
      icon: "/images/Customised Business Consultation Logo-01.png",
    },
    {
      title: " HR Consultations",
      slug: "hr-consultations",
      icon: "/images/grid.png",
    },{
      title: " Financial Consultations",
      slug: "financial-consultations",
      icon: "/images/grid.png",
    },{
      title: " Accounting Consultations",
      slug: "accounting-consultations",
      icon: "/images/grid.png",
    },{
      title: " Branding Consultations",
      slug: "branding-consultations",
      icon: "/images/grid.png",
    },
    {
      title: "Psychometric Test",
      slug: "psychometric-test",
      icon: "/images/PT card Logo.png",
    },
    {
      title: "Business Performance Dashboards",
      slug: "business-performance-dashboards",
      icon: "/images/grid.png",
    },
    {
      title: " Smart Tech Support",
      slug: "smart-tech-support",
      icon: "/images/grid.png",
    },

    {
      title: " SME Business Health Checkup",
      slug: "SME-business-health-checkup",
      icon: "/images/grid.png",
    },
    {
      title: "Property Consultations",
      slug: "property-consultations",
      icon: "/images/grid.png",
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
              <Link
                key={i}
                href={service.slug === "space" ? "/space" : service.slug === "sales-reengineering" ? 
                  "services/sales-reengineering" : service.type === "external" ? service.link || "" : `/services/${service.slug}`}
                target={service.type === "external" ? "_blank" : ""}
                rel={service.type === "external" ? "noopener noreferrer" : undefined}
                className={styles.serviceCardLink}
              >
                <motion.div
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
                  </div>
                </motion.div>
              </Link>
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
