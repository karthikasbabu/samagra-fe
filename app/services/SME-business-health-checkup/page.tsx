"use client";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { motion } from "framer-motion";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import ChatbotPage from "@/app/chatbot/page";
import FloatingAssessmentCTA from "@/app/components/FloatingAssessmentCTA";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function SMEBusinessHealthCheckupPage() {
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
              SME Business Health Checkup
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mt-6 text-lg md:text-xl max-w-3xl mx-auto italic text-slate-200"
            >
              A comprehensive diagnostic assessment to identify performance gaps, operational bottlenecks, and growth slowdowns across your business.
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
            Our Business Health Checkup is a structured evaluation of key business functions designed to pinpoint exactly <strong>where and why performance is slowing down</strong>. We assess each department through a data-driven and practical lens, helping entrepreneurs gain clarity before problems escalate.
          </motion.p>

          {/* What We Assess */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl font-extrabold text-[#002b6b] mt-10 mb-6"
          >
            What We Assess
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-lg leading-relaxed text-black mb-4"
          >
            We evaluate critical business areas including:
          </motion.p>

          <ul className="space-y-3 text-lg text-slate-700 ml-6">
            {[
              "Sales & Marketing",
              "Operations & Processes",
              "Finance & Cash Flow",
              "Human Resources & Talent",
              "Technology & Data"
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

          {/* How It Helps */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl font-extrabold text-[#002b6b] mt-10 mb-6"
          >
            How It Helps
          </motion.h2>

          <ul className="space-y-3 text-lg text-slate-700 ml-6">
            {[
              "Identifies root causes affecting growth and performance",
              "Highlights department-wise gaps and inefficiencies",
              "Provides clear, actionable insights for improvement",
              "Supports informed decision-making and prioritization"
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

          {/* Confidential & Entrepreneur-Focused */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl font-extrabold text-[#002b6b] mt-10 mb-6"
          >
            Confidential & Entrepreneur-Focused
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-lg leading-relaxed text-black"
          >
            The assessment report is <strong>strictly confidential</strong> and shared <strong>directly with the entrepreneur</strong>, ensuring privacy, trust, and unbiased clarity.
          </motion.p>

          {/* Outcome You Can Expect */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl font-extrabold text-[#002b6b] mt-10 mb-6"
          >
            Outcome You Can Expect
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-lg leading-relaxed text-black"
          >
            A structured diagnostic report with observations, risk areas, and recommendations—giving you a clear roadmap to stabilize, optimize, and accelerate business performance.
          </motion.p>

          {/* Assessment Button */}
          <div className="mt-10">
            <Link
              href="https://beta-samagra.nerdience.com/sme-tool/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                group inline-flex items-center gap-3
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
