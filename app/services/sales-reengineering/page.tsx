"use client";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { motion } from "framer-motion";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import ChatbotPage from "@/app/chatbot/page";
import FloatingAssessmentCTA from "@/app/components/FloatingAssessmentCTA";

export default function SalesReengineeringPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-slate-900">

        {/* HERO SECTION */}
        <section className="w-full bg-gradient-to-r from-[#0a1a3a] to-[#003071] text-white py-20 px-6">
          <div className="max-w-6xl mx-auto text-center mt-30">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-extrabold"
            >
              Sales Re-Engineering
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mt-6 text-lg md:text-xl max-w-3xl mx-auto italic text-slate-200"
            >
              Redesign Your Sales. Multiply Your Results.
            </motion.p>
          </div>
        </section>

        {/* INTRO SECTION */}
        <section className="max-w-6xl mx-auto px-6 py-15">

          {/* Problem statements */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-[#002b6b] mb-6 mt-4"
          >
            Is your sales team working hard—but results are still inconsistent?
          </motion.h2>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-[#002b6b] mb-6 mt-4"
          >
            Is your current sales process truly optimised for efficiency and results?
          </motion.h2>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-[#002b6b] mb-6 mt-4"
          >
            Do you know why deals are not closing?
          </motion.h2>


          {/* Intro Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg leading-relaxed text-black mt-8"
          >
          Samagra introduces the <strong>Sales Re-engineering</strong> program designed to tackle the unique challenges in your sales process and optimize it for maximum efficiency and effectiveness. Our program empowers you to achieve your organisations sales goals through proven methodologies and strategies, thereby helping you to elevate your sales game and drive growth for your business.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg leading-relaxed text-black mt-8"
          >
            Sales is not about pressure or persuasion- it’s about <strong> understanding human psychology, building trust, and executing a structured process consistently. </strong>In the <strong>Sales Re-Engineering Program</strong>, we go beyond theory and address the real psychology behind buying decisions.
            </motion.p>

          {/* WHAT YOU WILL LEARN */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-[#002b6b] mt-12 mb-4"
          >
            Through this program, you will learn:
          </motion.h2>

          <ul className="space-y-4 text-lg text-black font-semibold">
            {[
              "1. The psychology of making sales.",
              "2.	Learn 8 Steps of Sales process.",
              "3.	How to handle objections in sales?",
              "4.	How to practically make it possible to close a sales deal?",
              "5.	Learn effective and practical closing techniques in sales.",
              "6.	How to effectively communicate in sales?",
              "7.	How to become an excellent salesperson?",
              "8.	How to recruit skilled sales professionals?",
              "9.	Building an effective sales monitoring system?",
              "10.	How to build an efficient sales process in your organisation?",
            ].map((item, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-3"
              >
                
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-[#002b6b] mt-10"
          >
            From sales psychology to closing systems, this program covers it end-to-end. 
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-[#00a9ff] mt-10"
          >
            Turn your sales effort into a repeatable, scalable system with Samagra Sales Re-engineering! 
          </motion.p>

        </section>
      </main>
            <FloatingAssessmentCTA />
      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}
