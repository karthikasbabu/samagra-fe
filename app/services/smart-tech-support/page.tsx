"use client";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { motion } from "framer-motion";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import ChatbotPage from "@/app/chatbot/page";
import FloatingAssessmentCTA from "@/app/components/FloatingAssessmentCTA";

export default function SmartTechSupportPage() {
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
              Smart Tech Support
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mt-6 text-lg md:text-xl max-w-3xl mx-auto italic text-slate-200"
            >
              Smart, scalable technology solutions designed to support business growth, efficiency, and digital transformation.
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
            We help entrepreneurs and organizations align technology with business goals by offering end-to-end consulting, implementation, and support. From strategy to execution, our solutions simplify operations, enhance performance, and enable long-term scalability.
          </motion.p>

          {/* Service 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10 mt-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">1. Solution Consulting</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              We understand your business challenges and recommend the right technology solutions that align with your goals, budget, and growth plans.
            </p>
          </motion.div>

          {/* Service 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">2. Gap Analysis & Requirement Assessment</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              We evaluate your current systems and processes to identify gaps, inefficiencies, and improvement areas, ensuring technology truly supports your business needs.
            </p>
          </motion.div>

          {/* Service 3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">3. Cloud Platforms & Cloud Solutions</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              We design, deploy, and manage secure cloud solutions that improve accessibility, scalability, and cost efficiency across your organization.
            </p>
          </motion.div>

          {/* Service 4 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">4. Data Management & Data Architecture Solutions</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              We help structure, manage, and optimize your data for better decision-making, performance tracking, and business insights.
            </p>
          </motion.div>

          {/* Service 5 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">5. HRMS Automation Solutions</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              We implement HRMS solutions to automate payroll, attendance, employee records, performance tracking, and HR operations for improved efficiency.
            </p>
          </motion.div>

          {/* Service 6 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">6. E-commerce Solutions</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              We build and optimize e-commerce platforms that enhance customer experience, streamline operations, and drive online sales growth.
            </p>
          </motion.div>

          {/* Service 7 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">7. Digital Product Development</h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              We design and develop high-quality digital products, including mobile applications and websites, focused on usability, performance, and scalability.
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
