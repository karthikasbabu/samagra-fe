"use client";

import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import { motion } from "framer-motion";
import styles from "./books.module.css";
import Image from "next/image";
import WhatsAppButton from "../components/WhatsAppButton";
import ChatbotPage from "../chatbot/page";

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
    title: "VEEZHCHAKALILNINNU VIJAYATHILEKKU വീഴ്ചകളിൽ നിന്ന് വിജയത്തിലേക്ക്",
    author: "Madhu Bhaskaran",
    description:
      "(From Setbacks to Success) - a Malayalam book written by Madhu Bhaskaran, published by Malayala Manorama, a leading media group in Kerala. These books explain the Principles Of Success in and of human life. It is the milestone of motivational writings in Malayalam. He uses very simple language making it highly comprehensive and readable. Day to day incidents incorporated and interpreted with great success principles. The self-made and very successful trainer Madhu Bhaskaran gives concrete examples for the success principles from his own life experiences. If you start reading, it is difficult to stop without finishing the books. The book is available in Malayala Manorama offices and Manorama book stalls.",
    image: "/images/veezhchakalil ninn.png",
    buyLink: "https://amzn.in/d/iUuSYJH",
  },
  {
    id: 2,
    title: "LAKSHYAM NEDAAN SARIYAAYA THEERUMANANGAL ലക്ഷ്യം നേടാൻ ശരിയായ തീരുമാനങ്ങൾ",
    author: "Madhu Bhaskaran",
    description:
      "(Decision Making)- a Malayalam book written by Madhu Bhaskaran, published by Malayalam Manorama, a leading media group in Kerala This book explains the decision-making process and cognitive errors (thinking errors) in decision making. This book deals with the practical solutions to overcome the thinking errors. This is the first book in Malayalam on the subject of cognitive errors. The book is available in Malayala Manorama offices and Manorama book stalls.",
    image: "/images/Lakshyam.png",
    buyLink: "https://amzn.in/d/5oz3kAg",
  },
  {
    id: 3,
    title: "THOTTAVARKKUM JAIKKAM (BENEFITS OF FAILURE) തോറ്റവർക്കും ജയിക്കാം",
    author: "Madhu Bhaskaran",
    description:
      "(Benefits Of Failure) a Malayalam book written by Madhu Bhaskaran, published by Malayala Manorama a leading media group in Kerala. This book deals with the benefits of failure. Unfortunately in our society, failing is considered as worst event in life. Madhu Bhaskaran strongly opposes this approach. He proves the great advantages of failures in life with beautiful examples. He explains the great motivational thoughts in simple language. It is one of the best sellers in motivational books. The English translated edition is coming soon The book is available in Malayala Manorama offices and Manorama book stalls.",
    image: "/images/Thottavarkkum Jaikkaam.png",
    buyLink: "https://amzn.in/d/b9EvV0R",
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
        <h1 className={styles.titleHeading}>Our Books</h1>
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
                unoptimized      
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
    href={book.buyLink}
    target="_blank"        
    rel="noopener noreferrer"  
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
      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}
