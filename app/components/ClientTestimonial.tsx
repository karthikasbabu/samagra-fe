"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "../../styles/Home.module.css";

const testimonials = [
  {
    name: "Mr. Joby Mathew",
    title: "Managing Director, D'LIFE Home Interiors, Ernakulam, Kerala",
    quote:
      "Madhu Bhaskaran has been with us for several years, inspiring and motivating our team. His contribution has helped D'LIFE become the largest home interior furnishing company in Kerala. He truly knows the secret of exploring the hidden treasure within.",
    image: "/images/womensmiling.png",
  },
  {
    name: "Mr.Harshad",
    title: "Director, Brillianz and leaders group, UAE.",
    quote:
      "Outstanding master of his craft; incredibly bright with a treasure trove of knowledge; expert in changing human lives with his words, spontaneous personality that keep people positive. Mr. Madhu Bhaskaran is such a brilliant personality. I wish him all the best for his new venture Samagra. Let his magic turn the lives and bring up new talents.",
    image: "/images/testimonial2.png",
  },
  {
    name: "Tharun Saji",
    title: "Founder-Eco Power Solutions Angamaly, Ernakulam",
    quote:
      "Like the name suggests Business 360, It covers everything about business in a small capsule.",
    image: "/images/testimonial3.png",
  },
  {
    name: "Baiju P F",
    title: "Managing Director, Classic Surgicals, Kottayam, Kerala India",
    quote:
      "SPACE is the refuge for solo entrepreneurs. SPACE is a boon for the less business education. SPACE is the answer to our inventory, sales, employees and financial and dealings with partners doubts.",
    image: "/images/testimonial4.png",
  },
  {
    name: "Muhammed Kallat",
    title: "Managing Director, Eurotech Groups,Doha, Qatar",
    quote:
      "Dear Madhu Baskaran Sir, I want to thank you for all you have taught me in Business. The Knowledge and Wisdom you have imparted upon me has been a great help and support me in these Last 3 Months . I believe my Success due to your sincere support and mentorship. I want to express my deepest gratitude for believing in me.",
    image: "/images/testimonial4.png",
  },
  {
    name: "Sunil Augustine",
    title: "Founder, Teresa Designers, Thodupuzha, Kerala India",
    quote:
      "I am so excited to be a part of Space community. For me, this is a great opportunity to learn more from our mentor Madhu sir, and from the experiences of great entrepreneurs. Space is my second family where we can trust each other and discuss our business challenges and get solutions. Weekly Space meetings always gives us great experience and help us to grow more.",
    image: "/images/testimonial4.png",
  },
  {
    name: "M Jayachandran",
    title: "Music Director",
    quote:
      "Madhu Bhaskaran is one of the most wonderful persons I have met in my life. His theories on how to succeed in life and live with joy have always inspired me. I request the younger generation to listen to him, experience his wisdom and make life more worthwhile.",
    image: "/images/testimonial4.png",
  },
  {
    name: "Mohammed Ashraf",
    title: "Entrepreneur - Neo Hospitals, Abu Dhabi",
    quote:
      "Business 360 is a shortcut to bring our business closer together and in order to bring it to a professional line.",
    image: "/images/testimonial4.png",
  },
  {
    name: "Vishnu",
    title: "Founder & CEO at LIVRO Shipping L.L.C – Dubai, UAE",
    quote:
      "I am very glad to inform that attending Business 360 has been a total game changer in terms of the business concept I was having. It has given me deep insight about how company values have to be planned, steps to follow for recruitment process and Importance of company scaling at the right time and much more.",
    image: "/images/testimonial4.png",
  },
];

export default function ClientTestimonial() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  // Auto-rotate every 7 seconds (pause on hover)
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 7000);
    return () => clearInterval(timer);
  }, [paused]);

  const { name, title, quote, image } = testimonials[index];

  return (
    <section
      className={styles.testimonialSection}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={styles.container}>
        {/* Title */}
        <h2 className={styles.title}>What our clients say</h2>
        <h3 className={styles.subtitle}>These Growth Stories Inspire Us Every Day</h3>

        {/* Testimonial Layout */}
        <div className={styles.gridLayout}>
          {/* Left: Testimonial Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              className={styles.card}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className={styles.cardContent}>
                <p className={styles.clientInfo}>
                  <span className={styles.clientName}>{name} • </span>
                  <span className={styles.clientTitle}>{title}</span>
                </p>
                <blockquote className={styles.quote}>“{quote}”</blockquote>
              </div>

              {/* Arrows */}
              <div className={styles.arrows}>
                <button className={styles.arrowButtonLight} onClick={prev}>
                  <ArrowLeft className={styles.arrowIconBlue} />
                </button>
                <button className={styles.arrowButtonBlue} onClick={next}>
                  <ArrowRight className={styles.arrowIconWhite} />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right: Client Image */}
          <AnimatePresence mode="wait">
            <motion.div
              key={image}
              className={styles.imageContainer}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Image
                src={image}
                alt={name}
                fill
                priority
                className={styles.image}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
