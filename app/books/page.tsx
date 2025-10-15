"use client";

import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import { motion } from "framer-motion";
import styles from "./books.module.css";
import Image from "next/image";

interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
  image: string;
  downloadLink?: string;
  buyLink?: string;
}

const books: Book[] = [
  {
    id: 1,
    title: "The Art of Learning",
    author: "Josh Waitzkin",
    description:
      "A fascinating look at how to master any skill through mindset, patience, and deep practice.",
    image: "/images/books/book1.jpg",
    buyLink: "#",
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    description:
      "A powerful guide on building good habits and breaking bad ones to transform your life.",
    image: "/images/books/book2.jpg",
    buyLink: "#",
  },
  {
    id: 3,
    title: "Deep Work",
    author: "Cal Newport",
    description:
      "Rules for focused success in a distracted world — learn how to achieve more in less time.",
    image: "/images/books/book3.jpg",
    buyLink: "#",
  },
];

export default function BooksPage() {
  return (
    <>
      <Navbar />

      <motion.div
        className={styles.booksContainer}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h1 className={styles.title}>Our Books</h1>
        <p className={styles.subtitle}>
          Explore insightful books on learning, growth, and excellence.
        </p>

        <div className={styles.bookGrid}>
          {books.map((book) => (
            <motion.div
              key={book.id}
              className={styles.bookCard}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Image
                src={book.image}
                alt={book.title}
                width={250}
                height={340}
                className={styles.bookImage}
              />
              <div className={styles.bookContent}>
                <h3 className={styles.bookTitle}>{book.title}</h3>
                <p className={styles.bookAuthor}>by {book.author}</p>
                <p className={styles.bookDescription}>{book.description}</p>

                <div className={styles.buttonGroup}>
                  {book.downloadLink && (
                    <motion.a
                      href={book.downloadLink}
                      download
                      className={`${styles.button} ${styles.downloadBtn}`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Download
                    </motion.a>
                  )}
                  {book.buyLink && (
  <motion.a
    href={`/books/${book.id}`} // Dynamic route per book
    className={`${styles.button} ${styles.buyBtn}`}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    Buy Now
  </motion.a>
)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <Footer />
    </>
  );
}
