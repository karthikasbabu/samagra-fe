"use client";
import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import { motion } from "framer-motion";
import { Eye, Heart, MessageCircle } from "lucide-react";
import styles from "./blog.module.css";
import Link from "next/link";
import WhatsAppButton from "../components/WhatsAppButton";

const blogData = [
  {
    id: 1,
    description: "Exploring the latest trends and innovations in creative design.",
    image: "https://images.unsplash.com/photo-1503264116251-35a269479413",
    views: 120,
    likes: 34,
    comments: 12,
  },
  {
    id: 2,
    description: "Step-by-step guide to using animations effectively in modern web apps.",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df",
    views: 98,
    likes: 27,
    comments: 8,
  },
  {
    id: 3,
    description: "Boost your Next.js applications with these advanced techniques.",
    image: "https://images.unsplash.com/photo-1503264116251-35a269479413",
    views: 210,
    likes: 56,
    comments: 22,
  },
];

export default function BlogPage() {
  return (
    <>
    <Navbar/>

    <div className={styles.blogPage}>
      {/* Hero Section */}
     <section className={styles.heroSection}>
  <h1 className={styles.heroTitle}>
    Our Creative Blog
  </h1>

  <motion.div
    initial={{ scale: 1 }}
    animate={{ scale: [1, 1.1, 1] }}
    transition={{ duration: 6, repeat: Infinity }}
    className={styles.pulseCircle}
  />
</section>
      {/* Blog Cards */}
      <section className={styles.blogGrid}>
        {blogData.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            className={styles.blogCard}
          >
            <div className={styles.blogImageWrapper}>
              <img src={post.image} />
              <motion.div
                whileHover={{ scale: 1.1 }}
                className={styles.blogImageOverlay}
              >
              </motion.div>
            </div>
            <div className={styles.blogContent}>
              <p className={styles.blogDescription}>{post.description}</p>
              <div className={styles.blogStats}>
                <div className={styles.blogStatsLeft}>
                  <Eye className="w-4 h-4" /> {post.views}
                  <Heart className="w-4 h-4" /> {post.likes}
                  <MessageCircle className="w-4 h-4" /> {post.comments}
                </div>
                <Link href={`/blog/blog${post.id}`}>
  <button className={styles.readMoreBtn}>Read More</button>
</Link>

              </div>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
    <WhatsAppButton />
    <Footer/>
    </>
  );
}
