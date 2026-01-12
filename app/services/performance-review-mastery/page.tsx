"use client";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { motion } from "framer-motion";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import ChatbotPage from "@/app/chatbot/page";
import FloatingAssessmentCTA from "@/app/components/FloatingAssessmentCTA";

export default function PerformanceReviewPage() {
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
              Performance Review Mastery
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mt-6 text-lg md:text-xl max-w-3xl mx-auto italic text-slate-200"
            >
              A powerful 2-Day Workshop to transform your workforce into top performers.
            </motion.p>
          </div>
        </section>

        {/* INTRO SECTION */}
        <section className="max-w-6xl mx-auto px-6 py-15">

          {/* Problem statements */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-[#002b6b] mb-6 mt-4"
          >
            Is Your Team Performing at Its Best?
          </motion.h2>

          <ul className="space-y-4 text-lg text-black">
            {[
              "You have a good team — but have you been able to transform them into consistent top performers?",
              "Do you have structured review templates to evaluate performance effectively?",
              "Are you still searching for a reliable way to track growth and measure progress?",
              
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
            {/* LAST POINT — convert to blue paragraph */}
<motion.p
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4, delay: 0.4 }}
  viewport={{ once: true }}
  className="text-[#003e95] font-semibold text-lg mt-4"
>
  If yes, then it&apos;s time to rethink your performance review system!
</motion.p>
          </ul>

{/* Intro Paragraph */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-3xl leading-relaxed  text-[#002b6b] font-bold mt-8"
          >
            Transform Your Team Into a High-Performance Workforce

          </motion.h2>
          {/* Intro Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg leading-relaxed text-black mt-8"
          >
            This two-day program, crafted for entrepreneurs and their core leadership team, helps you align employee performance with organizational goals, develop KRAs and KPIs across all levels, and build a powerful review system that ensures accountability, productivity, and measurable growth.

          </motion.p>

          {/* WHAT YOU WILL LEARN */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-[#002b6b] mt-12 mb-4"
          >
            What You Will Learn!
          </motion.h2>

          <ul className="space-y-4 text-lg text-black">
            {[
              "Understanding the Basics of a Performance Review System",
              "Key Steps to Implement an Efficient Performance Review Process in Your Business",
              "Essential Tools and Ready-to-Use Templates for Effective Reviews",
              "Developing KRAs and KPIs for the organization, departments, and each employee",
              "How to Track and Evaluate Departmental Goals",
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

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-xl font-semibold text-[#002b6b] mt-10"
          >
            If you are ready to transform performance into progress and effort into results,  
            <span className="text-[#00a9ff]"> this is where the journey to high-performance leadership begins.</span>
          </motion.p>

        </section>
      </main>
      <FloatingAssessmentCTA />
      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}
