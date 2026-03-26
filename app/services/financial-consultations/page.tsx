"use client";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { motion } from "framer-motion";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import ChatbotPage from "@/app/chatbot/page";
import FloatingAssessmentCTA from "@/app/components/FloatingAssessmentCTA";

export default function FinancialConsultationPage() {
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
              Financial Advisory & Company Formation Services
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mt-6 text-lg md:text-xl max-w-3xl mx-auto italic text-slate-200"
            >
              Strategic financial guidance and structured compliance support to
              strengthen business foundations and drive long-term growth.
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
            We support entrepreneurs and organizations with end-to-end financial
            advisory, company formation, and compliance solutions. Our approach
            combines strategic insight, financial clarity, and regulatory
            alignment to help businesses operate efficiently and scale with
            confidence.
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-[#002b6b] mt-10 mb-6"
          >
            Scope of Work
          </motion.h2>

          {/* OFFERING 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">
               Valuation & Business Assessment
            </h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              We conduct detailed valuation and financial assessments for premium
              entrepreneurs and organizations associated with Samagra, providing
              clarity on business worth, growth potential, and strategic
              positioning.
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
              Professional Financial Consultation
            </h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              We offer expert guidance on financial planning, compliance
              requirements, structuring, and regulatory matters, ensuring
              informed decision-making at every stage of business growth.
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
              Structured Reports & Recommendations
            </h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              We deliver comprehensive reports, reviews, and actionable
              recommendations designed to improve organizational efficiency,
              financial health, and overall performance.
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
              Flexible Engagement Support
            </h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              We provide additional advisory or operational support during the
              engagement period, based on mutual discussion and evolving
              business requirements.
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
    Diagnostic Assessment & Roadmap
  </h3>
</motion.div>

{/* OFFERING 6 */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  viewport={{ once: true }}
  className="mb-10"
>
  <h3 className="text-2xl font-semibold text-[#003071]">
    Finance & Accounts Transformation
  </h3>
</motion.div>

{/* OFFERING 7 */}
<motion.div className="mb-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
  <h3 className="text-2xl font-semibold text-[#003071]">
    Financial Planning, Control & Reporting
  </h3>
</motion.div>

{/* OFFERING 8 */}
<motion.div className="mb-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
  <h3 className="text-2xl font-semibold text-[#003071]">
    Compliance Oversight (Advisory & Coordination)
  </h3>
</motion.div>

{/* OFFERING 9 */}
<motion.div className="mb-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
  <h3 className="text-2xl font-semibold text-[#003071]">
    Strategic CFO Advisory to Management / Promoters
  </h3>
</motion.div>

{/* OFFERING 10 */}
<motion.div className="mb-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
  <h3 className="text-2xl font-semibold text-[#003071]">
    Execution Support & Change Management
  </h3>
</motion.div>

{/* OFFERING 11 */}
<motion.div className="mb-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
  <h3 className="text-2xl font-semibold text-[#003071]">
    Capability Building, Crisis & Decision Support
  </h3>
</motion.div>

{/* OFFERING 12 */}
<motion.div className="mb-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
  <h3 className="text-2xl font-semibold text-[#003071]">
    Cross-Functional Financial Alignment
  </h3>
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
