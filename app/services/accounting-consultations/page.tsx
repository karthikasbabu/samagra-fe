"use client";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { motion } from "framer-motion";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import ChatbotPage from "@/app/chatbot/page";
import FloatingAssessmentCTA from "@/app/components/FloatingAssessmentCTA";

export default function AccountingConsultationPage() {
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
              Accounting Consultation Services
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mt-6 text-lg md:text-xl max-w-3xl mx-auto italic text-slate-200"
            >
              Expert accounting guidance to ensure financial accuracy, compliance,
              and informed business decision-making.
            </motion.p>
          </div>
        </section>

        {/* INTRO SECTION */}
        <section className="max-w-6xl mx-auto px-6 py-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-lg leading-relaxed text-black"
          >
            Our Accounting Consultation Services support entrepreneurs and
            organizations with structured accounting practices, financial
            clarity, and compliance readiness. We help businesses maintain
            accurate records, strengthen financial discipline, and gain clear
            insights into their financial position.
          </motion.p>

          {/* WHAT WE SUPPORT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-10 mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">
              What We Support
            </h3>
            <ul className="list-disc list-inside text-lg text-slate-700 mt-3 leading-relaxed space-y-2">
              <li>Accounting structure and process setup</li>
              <li>Bookkeeping review and optimization</li>
              <li>Financial statements and reporting support</li>
              <li>Expense tracking and cost control</li>
              <li>Advisory for audits and financial reviews</li>
            </ul>
          </motion.div>

          {/* HOW IT HELP */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">
              How It Help
            </h3>
            <ul className="list-disc list-inside text-lg text-slate-700 mt-3 leading-relaxed space-y-2">
              <li>Ensures accuracy and transparency in financial records</li>
              <li>Reduces compliance risks and financial discrepancies</li>
              <li>Improves financial control and accountability</li>
              <li>Supports better planning and decision-making</li>
              <li>Provides clarity on business financial records</li>
            </ul>
          </motion.div>

          {/* CONFIDENTIAL & PROFESSIONAL APPROACH */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">
              Confidential & Professional Approach
            </h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              All accounting reviews, discussions, and reports are handled with <strong>strict confidentiality,</strong> ensuring trust, data security, and
              professional integrity.
            </p>
          </motion.div>

          {/* OUTCOME YOU CAN EXPECT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-extrabold text-[#003071]">
              Outcome You Can Expect
            </h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              Reliable accounting systems, accurate financial insights, and
              expert guidance that help businesses operate smoothly and scale
              responsibly.
            </p>
          </motion.div>
        </section>
      </main>

      <FloatingAssessmentCTA />
      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}
