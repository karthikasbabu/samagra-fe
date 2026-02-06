"use client";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { motion } from "framer-motion";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import ChatbotPage from "@/app/chatbot/page";
import FloatingAssessmentCTA from "@/app/components/FloatingAssessmentCTA";

export default function BuildersDevelopersPropertyConsultationPage() {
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
              Builders/Developers(Property Consultation)
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mt-6 text-lg md:text-xl max-w-3xl mx-auto italic text-slate-200"
            >
              Strategic property support through trusted builder partnerships,
              offered as a value-added consultation service.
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
            As part of our consultation services, we collaborate with{" "}
            <strong>genuine and active builders and developers</strong> to provide
            our clients access to <strong>verified residential and commercial projects.</strong>
            This service helps entrepreneurs make informed property decisions
            that align with their business, investment, or expansion goals.
          </motion.p>

          {/* HOW THE SERVICE WORKS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-10 mb-10"
          >
            <h3 className="text-3xl font-extrabold text-[#003071]">
              How the Service Works
            </h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              We identify and onboard credible builders and developers and
              present relevant project options to our clients based on their
              requirements, objectives, and long-term plans. Property sharing is
              done strictly as a <strong>supportive advisory service,</strong> ensuring clarity,
              transparency, and alignment.
            </p>
          </motion.div>

          {/* SCOPE OF SUPPORT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-extrabold text-[#003071]">
              Scope of Support
            </h3>
          </motion.div>

          {/* VERIFIED BUILDER & DEVELOPER PARTNERSHIPS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">
              Verified Builder & Developer Partnerships
            </h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              Collaboration with reliable, compliant, and active builders and
              developers.
            </p>
          </motion.div>

          {/* CURATED PROJECT SHARING */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">
              Curated Project Sharing
            </h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              Sharing of suitable residential and commercial projects aligned
              with client needs as part of ongoing consultation.
            </p>
          </motion.div>

          {/* ADVISORY-LED PROPERTY SUPPORT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">
              Advisory-Led Property Support
            </h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              Guidance to help clients evaluate options, understand project
              positioning, and make informed decisions.
            </p>
          </motion.div>

          {/* CLIENT-FIRST & TRANSPARENT APPROACH */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">
              Client-First & Transparent Approach
            </h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              Project information is shared objectively, keeping the client’s
              interests and business goals at the center.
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
            <h3 className="text-3xl font-extrabold text-[#003071]">
              Outcome You Can Expect
            </h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              Access to trusted real estate opportunities, clarity in property decision-making, and strategic 
support without sales pressure-integrated seamlessly into our consultation services. 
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
