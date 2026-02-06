"use client";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { motion } from "framer-motion";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import ChatbotPage from "@/app/chatbot/page";
import FloatingAssessmentCTA from "@/app/components/FloatingAssessmentCTA";

export default function HRConsultationPage() {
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
              HR Consultation Services
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mt-6 text-lg md:text-xl max-w-3xl mx-auto italic text-slate-200"
            >
              Strategic HR solutions designed to build strong teams, streamline
              people processes, and support sustainable business growth.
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
            We partner with entrepreneurs and organizations to manage, optimize,
            and strengthen their human resources function. Our HR consultation
            services ensure the right people, policies, and systems are in place
            to drive performance, compliance, and employee engagement.
          </motion.p>

          {/* OFFERING 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-10 mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">
              1. Talent Acquisition Services
            </h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              We help identify, attract, and hire the right talent through
              structured recruitment processes aligned with role requirements
              and organizational culture.
            </p>
          </motion.div>

          {/* OFFERING 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">
              2. HR Consulting
            </h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              We provide expert guidance on HR policies, organizational
              structure, performance management, employee engagement, and HR
              best practices.
            </p>
          </motion.div>

          {/* OFFERING 3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">
              3. Payroll Services
            </h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              We manage accurate and timely payroll processing, statutory
              compliance, and reporting, allowing businesses to focus on core
              operations.
            </p>
          </motion.div>

          {/* OFFERING 4 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">
              4. Contract Staffing
            </h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              We offer flexible staffing solutions by providing skilled
              contractual resources to meet short-term, project-based, or
              seasonal workforce requirements.
            </p>
          </motion.div>

          {/* OFFERING 5 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">
              5. Data Management Services
            </h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              We ensure secure and organized management of employee data, HR
              records, and reports to support compliance, analytics, and
              decision-making.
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
