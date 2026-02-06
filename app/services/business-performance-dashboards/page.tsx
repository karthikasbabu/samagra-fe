"use client";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { motion } from "framer-motion";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import ChatbotPage from "@/app/chatbot/page";
import FloatingAssessmentCTA from "@/app/components/FloatingAssessmentCTA";

export default function BusinessPerformanceDashboardPage() {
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
              Business Performance Dashboard
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mt-6 text-lg md:text-xl max-w-3xl mx-auto italic text-slate-200"
            >
              A centralized, real-time view of your company’s financial and
              operational performance-built for entrepreneurs and
              decision-makers.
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
            Our Dashboard service provides a <strong> comprehensive
            Financial and CEO Dashboard</strong> that brings critical
            business data into one clear, actionable view. It enables leaders to
            track performance, identify risks early, and make informed decisions
            without relying on fragmented reports.
          </motion.p>

          {/* WHAT THE DASHBOARD COVERS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-10 mb-10"
          >
            <h3 className="text-2xl font-extrabold text-[#003071]">
              What the Dashboard Covers
            </h3>
            <ul className="list-disc list-inside text-lg text-slate-700 mt-3 leading-relaxed space-y-2">
              <li>Financial performance and key metrics</li>
              <li>Revenue, expenses, and profitability tracking</li>
              <li>Cash flow and financial health indicators</li>
              <li>Sales and operational performance</li>
              <li>Department-wise performance overview</li>
              <li>Key KPIs for leadership decision-making</li>
            </ul>
          </motion.div>

          {/* HOW IT HELPS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-extrabold text-[#003071]">
              How It Helps
            </h3>
            <ul className="list-disc list-inside text-lg text-slate-700 mt-3 leading-relaxed space-y-2">
              <li>Offers complete visibility into business performance</li>
              <li>Simplifies complex data into easy-to-read insights</li>
              <li>Enables faster, smarter strategic decisions</li>
              <li>Identifies trends, gaps, and risks in real time</li>
              <li>Reduces dependency on multiple reports and teams</li>
            </ul>
          </motion.div>

          {/* CONFIDENTIAL & LEADERSHIP-FOCUSED */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-extrabold text-[#003071]">
              Confidential & Leadership-Focused
            </h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              The dashboard is designed exclusively for
              <strong>entrepreneurs, founders, and CEOs</strong>, with <strong>secure
              and confidential access </strong> to ensure data integrity and privacy.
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
            <h4 className="text-2xl font-extrabold text-[#003071]">Outcome You Can Expect </h4>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              A single, powerful dashboard that delivers clarity, control, and confidence-helping leaders stay aligned with performance and growth goals. 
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
