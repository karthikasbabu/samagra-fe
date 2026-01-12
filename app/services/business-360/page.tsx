"use client";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import ChatbotPage from "@/app/chatbot/page";
import { motion } from "framer-motion";
import FloatingAssessmentCTA from "@/app/components/FloatingAssessmentCTA";

export default function Business360Page() {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
     <section className="relative w-full bg-gradient-to-r from-[#0a1a3a] to-[#003071] text-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center mt-30">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-extrabold leading-tight"
          >
            BUSINESS 360 
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-slate-200"
          >
           BUSINESS 360 offers a comprehensive approach to business management, empowering you to drive revenue, optimize operations, and achieve lasting success. This <strong>6-months of MINI MBA COURSE</strong> is designed to elevate your business to new heights of growth and profitability.
          </motion.p>
        </div>
      </section>

      {/* 12 PILLARS SECTION */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#002b6b] text-center">
            The 12 Pillars for Business Success
          </h2>

         
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
            {[
              "Entrepreneur Mindset",
              "Business Idea / Market Research",
              "Business Plan & Model",
              "Foundation - Core Purpose, Values & Strategy",
              "Marketing",
              "Sales Management",
              "Customer Service",
              "HR & People Management",
              "Systems & Process",
              "Operational Efficiency",
              "Finance",
              "Growth to the Next Level",
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="p-5 border rounded-xl shadow hover:shadow-lg transition bg-[#f8fbff]"
              >
                <p className="font-semibold text-[#08103a] text-lg">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PAIN POINTS SECTION */}
      <section className="py-16 px-6 bg-[#f1f6ff]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-[#002b6b]">
            Are You Facing These Challenges?
          </h2>

          <ul className="mt-8 space-y-4 text-lg text-slate-700 mx-auto max-w-3xl">
            <li>• Are you drained by daily business operations?</li>
            <li>• Struggling with employee management?</li>
            <li>• Facing financial challenges?</li>
            <li>• Dreaming of growth?</li>
          </ul>

          <p className="mt-8 text-center text-lg text-black max-w-3xl mx-auto">
            Experience our MINI MBA COURSE, a comprehensive workshop series spanning 12 sessions over six months. Each month, participants will engage in two consecutive days of learning, with sessions running from 10 am to 6 pm on both days.
          </p>
        </div>
      </section>

      {/* COURSE FORMAT */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#002b6b]">
            WHAT YOU WILL GET IN 6 MONTHS?
          </h2>

         

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "12 OFFLINE WORKSHOP SESSIONS",
                desc: "Deep-dive, interactive, and expert-guided sessions.",
              },
              {
                title: "20+ TOOLS & TEMPLATES to Implement LEARNINGS!",
                desc: "Practical business tools to instantly apply learning.",
              },
              {
                title: "12 DIGITAL HANDOUTS for Easy Learning!",
                desc: "Clear summaries for easy revision and implementation.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 bg-[#f8fbff] rounded-xl shadow border hover:shadow-lg transition"
              >
                <h3 className="font-bold text-xl text-[#08103a]">{item.title}</h3>
                <p className="mt-3 text-slate-700">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
<FloatingAssessmentCTA />
      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}
