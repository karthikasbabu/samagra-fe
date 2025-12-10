"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function MaintenancePage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white text-[#04016c] relative overflow-hidden">

      {/* Background Blobs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.25, scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -top-32 -left-20"
      />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.25, scale: [1, 1.15, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute w-[450px] h-[450px] bg-white/10 rounded-full blur-3xl -bottom-32 -right-20"
      />

      {/* Main Section */}
      <div className="relative z-10 text-center px-6 max-w-2xl">
        
        {/* Illustration */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <Image
            src="/favicon.svg"
            alt="Maintenance Icon"
            width={70}
            height={70}
            className="drop-shadow-lg"
          />
        </motion.div>

        {/* Title */}
        <motion.h1
  initial={{ opacity: 0, scale: 0.95 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.6 }}
  className="
    text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-xl
    bg-gradient-to-r from-[#04016c] via-indigo-600 to-[#00b0ee]
    bg-clip-text text-transparent
    animate-gradient
  "
>
  We&apos;ll Be Back Soon!
</motion.h1>


        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg md:text-xl text-[#04016c] mt-4 leading-relaxed"
        >
          Our website is currently undergoing scheduled maintenance.  
          We&apos;re working hard to improve your experience — thank you for your patience!
        </motion.p>


        

        {/* Message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-10 text-[#00b0ee]/80 text-sm max-w-lg mx-auto"
        >
          If you need immediate assistance, please contact our support team.
        </motion.p>

         <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Link
            href="/"
            className="inline-block mt-8 bg-[#00b0ee] text-[#04016c] px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-[#04016c] hover:text-[#00b0ee] transition-all hover:-translate-y-1"
          >
            Go Home
          </Link>
        </motion.div>

      </div>
    </div>
  );
}
