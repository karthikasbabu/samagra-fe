"use client";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { motion } from "framer-motion";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import ChatbotPage from "@/app/chatbot/page";
import FloatingAssessmentCTA from "@/app/components/FloatingAssessmentCTA";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function PsychometricPage() {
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
              Smart Hiring with Psychometric Assessment
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mt-6 text-lg md:text-xl max-w-3xl mx-auto italic text-slate-200"
            >
              “Go beyond resumes to identify the right talent for the right role”
            </motion.p>
          </div>
        </section>

        {/* INTRO SECTION */}
        <section className="max-w-6xl mx-auto px-6 py-15">

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-lg leading-relaxed text-black mb-6 mt-4"
          >
            Hiring the right candidate requires more than resumes and interviews. 
            Samagra introduces <strong>Psychometric Assessment Services</strong> which help HR 
            teams and entrepreneurs make <strong>objective, data-driven hiring decisions </strong> with confidence.

          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-lg leading-relaxed text-black"
          >
           We assess candidates on  <strong>personality traits, cognitive abilities, behavioral patterns, 
            emotional intelligence, and role fit, </strong> giving clear insights beyond surface-level evaluations.
          </motion.p>

          {/* QUESTIONS SECTION */}
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-2xl font-semibold text-[#002b6b] mt-10 mb-4"
          >
            How It Helps
          </motion.h3>

          <ul className="space-y-4 text-lg text-black">
            {[
               "Improves hiring accuracy" ,
               "Reduces attrition and hiring risks", "Saves time and recruitment costs",
               "Enables unbiased and structured candidate evaluation",
               "Ensures better role and culture fit"
            ].map((q, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-3"
              >
                <span className="text-[#00a9ff] text-xl mt-1">•</span>
                <span>{q}</span>
              </motion.li>
            ))}
          </ul>


          {/* LEARN SECTION */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-2xl font-semibold text-[#002b6b] mt-12 mb-4"
          >
            Ideal For
          </motion.h2>


          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-lg leading-relaxed text-black mb-6 mt-4"
          >
            HR professionals, entrepreneurs, startups, and growing organizations looking to build high-performing teams. <br/>
            </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-lg leading-relaxed text-black mb-6 mt-4"
          >
            <strong>Outcome: </strong>Clear insights, better hiring decisions, and stronger teams.
          </motion.p>

          <div className="mt-8">
      <Link
        href="\psychometric-test"
        className="
          group inline-flex  items-center gap-3
          bg-[#00A9FF] hover:bg-[#00BFFF] 
          text-white px-6 py-3 rounded-full
          font-semibold shadow-lg transition-all duration-300
          hover:-translate-y-1 leading-relaxed"
      >
        <span className="transition-all duration-300 group-hover:tracking-wide">
          Take Assessment
        </span>
        <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-2" />
      </Link>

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
