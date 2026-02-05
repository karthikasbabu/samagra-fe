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
            className="text-3xl font-bold text-[#002b6b] mt-10 mb-6"
          >
            Core Business Consultation Services 
          </motion.h2>

          {/* OFFERING 1 - IPO READINESS */}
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

          {/* OFFERING 2 - BUSINESS CONSULTATION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">2. Business Consultation</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              Our business consultation identifies bottlenecks, redesigns processes, builds clarity in strategy, and strengthens business execution.
We work closely with founders to achieve stability, growth & scalability.

            </p>
          </motion.div>

          {/* OFFERING 3 - FINANCIAL AUDITING */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">3. Financial Auditing</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              Financial clarity is business clarity.
 Our auditing solutions help organizations identify financial leaks, reduce losses, strengthen controls, and ensure complete compliance and transparency.
 We help you understand your numbers so you can make decisions with confidence.

            </p>
          </motion.div>

          {/* OFFERING 4 - HR CONSULTING */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">4. HR Consulting</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
Systems make employees grow. Employees make businesses grow.
 Our HR consulting framework helps businesses create a performance-driven culture with structured hiring, training, evaluation, and development processes.

            </p>
          </motion.div>

          {/* OFFERING 5 - BRANDING */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">5. Branding</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
             A great product without branding is like a story never told.
 We build brand assets and identity that not only differentiate you in the market but also establish credibility and trust.

            </p>
          </motion.div>

          {/* FINAL STATEMENT */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-10 text-xl font-semibold text-[#002b6b] text-center"
          >
            Your business needs direction, clarity, and results.  
            With expert guidance, our team solves your challenges and drives your business to the next level.
          </motion.p>
        </section>
      </main>
<FloatingAssessmentCTA  />
      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}
