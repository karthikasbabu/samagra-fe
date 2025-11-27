"use client";
import { useState } from "react";
import styles from '../../styles/Home.module.css';
import { motion, AnimatePresence } from "framer-motion";


export default function FaqAndCommunity() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: "What is Samagra?", a: `With more than 6 years of experience and expertise in
improving and transforming the entrepreneurial journey
of more than 2 lakh entrepreneurs worldwide, Samagra is
a top entrepreneurial training and consulting organization
in Kerala.` },
    {
      q: "Who can participate in our programs?",
      a: `Our training programs are designed for all Entrepreneurs,
SME owners, business leaders, who thrive to take their
business to the next level of growth, strengthen business
systems, revenue and profit, build a scalable business
and develop leaders in business. Samagra is accessible
to entrepreneurs who enjoy learning and development.`,
    },
    { q: "What are our offerings?", a: `Samagra provides a comprehensive learning experience
through community learning, online and offline programs,
live workshops, residential training programs, and
mentoring sessions. These are all intended to assist
business owners in converting all of their company's core
functions into a system that generates steady growth.` },
    { q: "How can Samagra support the growth of entrepreneurs?", a: `Samagra supports entrepreneurs by providing structured
learning modules and syllabus, expert mentoring, and
result-driven systems that strengthen core functions of
business. During the entire learning journey
entrepreneurs gain clarity, tools, and strategies needed to
scale profitably. We leverage entrepreneurs to best utilise
their energy and time to focus on what truly drives
business success.` },
    { q: "What sets Samagra apart from the competition?", a: `We combine expert learning with efficient tools and
templates. More than just theory based learning, we equip
entrepreneurs with innovative tools and ready to use
templates that ease the implementation of learning from
our programs. We help entrepreneurs to practically apply
the learning to their business.`},
  ];

  return (
    <div className={styles.faqWrapper}>
      {/* FAQ Section */}
      <section className={styles.faqSection}>
        
        {/* Title animation */}
        <motion.h2
          className={styles.faqTitle}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.6 }}
        >
          Frequently asked Questions
        </motion.h2>

        <div className={styles.faqGrid}>
          {Array.from({ length: 2 }).map((_, col) => (
            <div key={col} className={styles.faqColumn}>
              {faqs
                .filter((_, idx) => idx % 2 === col)
                .map((faq, i) => {
                  const realIndex = faqs.findIndex(
                    (_, idx) => idx % 2 === col && Math.floor(idx / 2) === i
                  );

                  const isOpen = openIndex === realIndex;

                  return (
                    <motion.div
                      key={realIndex}
                      onClick={() =>
                        setOpenIndex(isOpen ? null : realIndex)
                      }
                      className={`${styles.faqItem} ${
                        isOpen ? styles.faqOpen : ""
                      }`}
                      
                      // Fade-up animation per item
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-15%" }}
                      transition={{
                        duration: 0.6,
                        delay: realIndex * 0.1,
                      }}

                      whileHover={{ scale: 1.02 }}
                    >
                      <span className={styles.faqNumber}>
                        {String(realIndex + 1).padStart(2, "0")}
                      </span>

                      <div className={styles.faqContent}>
                        <div className={styles.faqHeader}>
                          <h3 className={styles.faqQuestion}>{faq.q}</h3>

                          {/* Toggle animation */}
                          <motion.span
                            className={styles.faqToggle}
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            +
                          </motion.span>
                        </div>

                        {/* Animated Answer */}
                        <AnimatePresence mode="wait">
                          {isOpen && (
                            <motion.p
                              key="answer"
                              className={styles.faqAnswer}
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.4 }}
                            >
                              {faq.a}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  );
                })}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
