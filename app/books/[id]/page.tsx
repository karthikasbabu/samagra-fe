"use client";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useParams } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";

const books = [
  {
    id: 1,
    title: "The Art of Learning",
    author: "Josh Waitzkin",
    description:
      "A fascinating look at how to master any skill through mindset, patience, and deep practice.",
    image: "/images/book.jpg",
    price: 499,
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    description:
      "A powerful guide on building good habits and breaking bad ones to transform your life.",
    image: "/images/book.jpg",
    price: 399,
  },
  {
    id: 3,
    title: "Deep Work",
    author: "Cal Newport",
    description:
      "Rules for focused success in a distracted world — learn how to achieve more in less time.",
    image: "/images/book.jpg",
    price: 450,
  },
];


export default function BookDetailPage() {
  const params = useParams();
  const book = books.find((b) => b.id === Number(params.id));

  if (!book) return <p>Book not found</p>;

  const handleBuy = () => alert(`"${book.title}" purchased for ₹${book.price}!`);
  const handleRead = () => alert(`Opening "${book.title}" for reading...`);

  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-10 items-start md:items-center">
          
          {/* Book Cover with subtle zoom and shadow animation */}
          <motion.div
            className="flex-shrink-0"
            initial={{ scale: 0.9, boxShadow: "0 0 0 rgba(0,0,0,0)" }}
            animate={{ scale: 1, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <Image
              src={book.image}
              alt={book.title}
              width={400}
              height={550}
              className="rounded-lg object-cover"
            />
          </motion.div>

          {/* Book Details sliding in */}
          <motion.div
            className="flex-1"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          >
            <h1 className="text-4xl font-bold mb-4">{book.title}</h1>
            <p className="text-gray-600 text-lg mb-6">by {book.author}</p>
            <p className="text-gray-800 text-base mb-6">{book.description}</p>
            <p className="text-2xl font-semibold mb-6">Price: ₹{book.price}</p>

            <div className="flex flex-wrap gap-4">
              <motion.button
                onClick={handleBuy}
                whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(0,0,0,0.2)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#00B0EE] text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Buy and Download
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </>
  );
}
