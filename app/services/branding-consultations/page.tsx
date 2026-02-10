"use client";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { motion } from "framer-motion";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import ChatbotPage from "@/app/chatbot/page";
import FloatingAssessmentCTA from "@/app/components/FloatingAssessmentCTA";

export default function BrandingConsultationPage() {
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
              Branding Consultation Services
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mt-6 text-lg md:text-xl max-w-3xl mx-auto italic text-slate-200"
            >
              End-to-end branding solutions designed to build, manage, and protect
              your brand assets.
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
            Our Branding Consultation Services offer <strong>customised branding packages </strong>
            aligned with your business goals and market positioning. We combine
            strategic brand thinking with creative execution while ensuring your
            brand assets are well-organized, secure, and consistently supported.
          </motion.p>

          {/* SCOPE OF WORK */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-10 mb-10"
          >
            <h3 className="text-2xl font-extrabold text-[#003071]">
              Scope of Work
            </h3>
          </motion.div>

          {/* CUSTOMIZED BRANDING PACKAGES */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">
              Customized Branding Packages
            </h3>
            <p className="text-lg text-slate-700 mt-3 leading-relaxed">
              Tailored branding solutions based on your business stage, industry,
              and growth objectives.
            </p>
          </motion.div>

          {/* BRAND ASSET CREATION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">
              Brand Asset Creation
            </h3>
            <ul className="list-disc list-inside text-lg text-slate-700 mt-3 leading-relaxed space-y-2">
              <li>Logo design</li>
              <li>Business card design</li>
              <li>Brochure and flyer design</li>
              <li>Print and marketing material design</li>
            </ul>
          </motion.div>

          {/* DIGITAL BRANDING TOOLS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">
              Digital Branding Tools
            </h3>
            <ul className="list-disc list-inside text-lg text-slate-700 mt-3 leading-relaxed space-y-2">
              <li>Social media creatives and templates</li>
              <li>Website design</li>
              <li>Email template design</li>
            </ul>
          </motion.div>

          {/* BRAND GUIDELINES & DOCUMENTATION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">
              Brand Guidelines & Documentation
            </h3>
            <ul className="list-disc list-inside text-lg text-slate-700 mt-3 leading-relaxed space-y-2">
              <li>Detailed brand guideline document covering logo usage, color
              palettes, typography, tone, and visual standards</li>
            </ul>
          </motion.div>

          {/* BRAND ASSET SUPPORT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-[#003071]">
              Brand Asset Support
            </h3>
            <ul className="list-disc list-inside text-lg text-slate-700 mt-3 leading-relaxed space-y-2">
              <li>
                Organized access to brand files for internal teams and vendors
              </li>
              <li>
                Ongoing brand support, updates, and revisions to maintain
                consistency
              </li>
            </ul>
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
              A strong, consistent, and well-managed brand identity supported by
              organized assets and continuous branding assistance.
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
