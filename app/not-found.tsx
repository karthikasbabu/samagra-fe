"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white text-[#04016c] relative overflow-hidden">

      {/* Floating Blob Animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3, scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -top-32 -left-32"
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.25, scale: [1, 1.15, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute w-[450px] h-[450px] bg-white/10 rounded-full blur-3xl -bottom-32 -right-32"
      />

      {/* Main Content */}
      <div className="relative z-10 text-center px-6">
        
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <Image
            src="/favicon.svg"
            alt="Samagra Logo"
            width={60}
            height={60}
            className="drop-shadow-lg"
          />
        </motion.div>

        {/* 404 Heading */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-7xl font-extrabold tracking-tight drop-shadow-xl"
        >
          404
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-2xl font-semibold mt-3"
        >
          Oops! Page not found.
        </motion.h2>

        <p className="text-[#04016c] mt-3 max-w-xl mx-auto leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist.
          Let&apos;s get you back to where you belong.
        </p>

        {/* Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Link
            href="/"
            className="inline-block mt-8 bg-[#00b0ee] text-[#04016c] px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-[#04016c] hover:text-[#00b0ee] transition-all hover:-translate-y-1"
          >
            Back to Home
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
