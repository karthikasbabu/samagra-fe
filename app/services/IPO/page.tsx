"use client";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { motion } from "framer-motion";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import ChatbotPage from "@/app/chatbot/page";
import FloatingAssessmentCTA from "@/app/components/FloatingAssessmentCTA";

export default function IPOReadinessPage() {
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
              IPO Readiness Program
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mt-6 text-lg md:text-xl max-w-3xl mx-auto italic text-slate-200"
            >
              “If you are dreaming IPO — this is where preparation becomes execution”
            </motion.p>
          </div>
        </section>

        {/* INTRO SECTION */}
        <section className="max-w-6xl mx-auto px-6 py-15">

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-[#002b6b] mb-6 mt-4"
          >
            Kerala&apos;s FIRST IPO Readiness Program
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-lg leading-relaxed text-black"
          >
           For the first time ever, <strong>Samagra </strong>has developed a dedicated training platform designed exclusively to help SMEs <strong>prepare, structure, and position themselves for IPO listing.</strong>

          </motion.p>

          {/* QUESTIONS SECTION */}
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-2xl font-semibold text-[#002b6b] mt-10 mb-4"
          >
            Still unsure about IPO?
          </motion.h3>

          <ul className="space-y-4 text-lg text-black">
            {[
              "Is IPO only for corporate companies or can an SME also go public?",
              "Do I need a very high turnover to think about IPO?",
              "How do I know if my business is IPO ready?",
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

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg leading-relaxed text-black mt-6"
          >
            At Samagra, you will get clear direction to make your business IPO ready.  
            <strong className="text-[#002b6b]"> IPO is not a choice — it&apos;s an Opportunity!</strong>
          </motion.p>

          {/* LEARN SECTION */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-[#002b6b] mt-12 mb-4"
          >
            You Will Learn!
          </motion.h2>

          <ul className="space-y-4 text-lg text-black">
            {[
              "What is SME IPO? — An introduction to SME IPOs and why they matter for small and medium businesses.",
              "Why should a company choose IPO? — Exploring the benefits and advantages of going public .",
              "What are the step-by-step processes for an SME to go public through IPO?",
              "Learn the key criteria required to launch a successful SME IPO.",
            ].map((item, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-3"
              >
                <span className="text-[#00a9ff] text-xl mt-1">•</span>
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-xl font-semibold text-[#002b6b] mt-10"
          >
            If IPO is your destination, <span className="text-[#00a9ff]">SAMAGRA</span> is your launchpad.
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
