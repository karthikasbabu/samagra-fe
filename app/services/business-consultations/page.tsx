"use client";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { motion } from "framer-motion";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import ChatbotPage from "@/app/chatbot/page";
import FloatingAssessmentCTA from "@/app/components/FloatingAssessmentCTA";

export default function BusinessConsultationPage() {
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
              Business Consultation Services 
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mt-6 text-lg md:text-xl max-w-3xl mx-auto italic text-slate-200"
            >
              Strategic consulting solutions to strengthen business models, streamline operations, and prepare organizations for sustainable growth—(Kerala & GCC) 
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
            Our Business Consultation Services are designed to support entrepreneurs and organizations 
            through critical growth, transition, and expansion phases. We work closely with leadership 
            teams to diagnose challenges, optimize structures, and implement practical solutions that 
            drive measurable outcomes. 
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl font-extrabold text-[#002b6b] mt-10 mb-6"
          >
            Core Business Consultation Services 
          </motion.h2>

          {/* Consultation Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">Business Model Evaluation</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
             Comprehensive evaluation of your existing business model to assess scalability, profitability, and long-term sustainability.
            </p>
          </motion.div>

          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">Preliminary Study Analysis & Implementation Support</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              In-depth analysis of business performance, challenges, and opportunities, followed by 
              structured implementation support to drive results. 
            </p>
          </motion.div>

          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">Change Management</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              Strategic guidance to manage organizational change, align teams, and ensure smooth 
              adoption of new processes, systems, or structures.
            </p>
          </motion.div>

          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">SME IPO Readiness Program</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              End-to-end advisory support to prepare SMEs for IPO readiness, including process 
              alignment, governance structuring, and compliance preparedness. 
            </p>
          </motion.div>

          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">Business, Process & Organization Structuring & Streamlining</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
             Assessment and optimization of business processes, organizational structure, and workflows 
             to improve efficiency, accountability, and performance. 
            </p>
          </motion.div>

          {/* GCC Service */}

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl font-extrabold text-[#002b6b] mt-10 mb-6"
          >
            GCC (Dubai & Middle East) Business Support Services 
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-xl font-bold text-[#002b6b] mt-10 mb-6"
          >
            Specialized advisory and operational support for businesses operating in 
            or expanding to GCC markets.  
          </motion.h2>

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-2xl font-extrabold text-[#002b6b] mt-10 mb-6"
          >
              GCC-Specific Services 
          </motion.h3>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">Audits & Taxation</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
             Professional support for audits, taxation, and regulatory compliance in line with GCC 
             statutory and reporting requirements. 
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">Business, Process & Organization Structuring & Streamlining</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
             Tailored structuring solutions to align operations with regional regulations, cultural dynamics, and business practices.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">ERP Implementation Services</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              Advisory and implementation support for ERP systems to enhance operational visibility, control, and efficiency. 
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">Company Formation & Visa-Related Services</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
             End-to-end support for company setup, licensing, documentation, and visa-related processes in GCC countries.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">Recruitment Services (Dubai-Based Firms)</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
             Specialized recruitment support for Dubai-based organizations, focusing on professional and senior-level hiring aligned with regional market needs.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h4 className="text-3xl font-extrabold text-[#003071]">Outcome You Can Expect </h4>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              Clear business insights, optimized structures, regulatory readiness, and strategic support—enabling confident decision-making and sustainable growth across markets. 
              </p>
          </motion.div>

          
        </section>
      </main>
<FloatingAssessmentCTA  />
      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}
