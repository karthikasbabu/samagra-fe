"use client";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { motion } from "framer-motion";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import ChatbotPage from "@/app/chatbot/page";
import FloatingAssessmentCTA from "@/app/components/FloatingAssessmentCTA";

export default function PeopleManagementPage() {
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
              People Management Program
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mt-6 text-lg md:text-xl max-w-3xl mx-auto italic text-slate-200"
            >
              “Leaders get and have the employees they deserve”
            </motion.p>
          </div>
        </section>

        {/* IMAGE BANNER 
        <section className="flex justify-center py-12 px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-2xl shadow-lg max-w-4xl"
          >
            <Image
              src="/images/people-management.jpg"
              alt="People Management Training"
              width={1400}
              height={700}
              className="w-full h-auto object-cover"
            />
          </motion.div>
        </section>*/}

        {/* INTRO SECTION */}
        <section className="max-w-6xl mx-auto px-6 py-15">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-lg leading-relaxed text-black"
          >
            Aligning is the very fabric of leadership. Too often, we are ill prepared
            to manage these processes well.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg leading-relaxed text-black mt-4"
          >
            Our One-day Offline Training program equips entrepreneurs with the essential
            skills and strategies needed to effectively manage their teams and drive business
            growth. By focusing on leadership development, communication techniques, and
            team-building strategies, entrepreneurs will learn to inspire and motivate teams
            to achieve success.
          </motion.p>

          {/* HEADING */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-[#002b6b] mt-10 mb-4"
          >
            Our comprehensive one-day program helps you:
          </motion.h2>

          {/* BULLET POINTS */}
          <ul className="space-y-4 text-lg text-black">
            {[
              "Build a dream team through hiring and onboarding",
              "Classify employees to manage effectively",
              "Implement employee engagement activities",
              "Delegate and coach your team to ensure success",
              "Reduce attrition",
              "Develop a team culture that will accelerate impact",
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
        </section>

        {/* WHY SECTION */}
        <section className="max-w-6xl mx-auto px-6 py-12 bg-[#f8fbff] rounded-2xl my-10 shadow-sm">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-[#002b6b]"
          >
            Address Your Pain Point!
          </motion.h2>

          <motion.h3
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-2xl font-semibold mt-4 mb-4"
          >
            Why is it essential to invest in People Management?
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-slate-700 leading-relaxed"
          >
            People management is the art of managing, empowering, and developing the workforce
            within an organization.
          </motion.p>

          {/* Importance List */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-lg text-slate-700 leading-relaxed mt-6"
          >
            <strong className="text-[#002b6b]">It&apos;s important because,</strong>
          </motion.p>

          <ul className="space-y-4 text-lg text-slate-700 mt-4">
            {[
              "A well-managed workforce can help organizations retain top talent, boost performance, develop future leaders, and build a positive workplace culture that attracts new employees.",
              "Organizations can foster a collaborative and engaged workforce that is equipped to meet the challenges of an ever-evolving business landscape.",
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
        </section>
      </main>
      <FloatingAssessmentCTA />
      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}
