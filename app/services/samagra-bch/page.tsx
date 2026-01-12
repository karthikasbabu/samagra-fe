"use client";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { motion } from "framer-motion";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import ChatbotPage from "@/app/chatbot/page";
import FloatingAssessmentCTA from "@/app/components/FloatingAssessmentCTA";


export default function ELHPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-[#0f172a]">
        {/* ------------------ HERO SECTION ------------------ */}
        <section className="bg-gradient-to-br from-[#0f172a] via-[#0b1d3a] to-[#002b6b] text-white py-24 px-6">
          <div className="max-w-6xl mx-auto text-center mt-30">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-extrabold"
            >
              Business Coaching Hub (BCH)
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-slate-200"
            >
             The ultimate learning community for all entrepreneurs. <br /> 
             BCH is a one-year transformational journey designed for entrepreneurs to build and strengthen solid business foundations of business by giving them the skills, clarity, and network required for long-term success.

            </motion.p>
          </div>
        </section>

        {/* ------------------ PAIN POINTS ------------------ */}
        <section className="max-w-6xl mx-auto py-20 px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-[#002b6b]"
          >
            Are You Facing These Challenges?
          </motion.h2>

          <ul className="mt-6 space-y-3 text-lg text-[#0f172a] leading-relaxed">
            <li>• Struggling to scale because your business fundamentals aren&apos;t strong enough?</li>
            <li>• Feeling like sales, marketing, HR, and finance are all moving in different directions?</li>
            <li>• Want to build systems so your business grows beyond your daily involvement?</li>
            <li>• Need guidance and a powerful community to upgrade your business thinking?</li>
          </ul>

         

          <h3 className="mt-10 text-2xl font-bold">ONE YEAR • SIX CORE FUNCTIONS • ONE STRONGER BUSINESS</h3>
        </section>

        {/* ------------------ 6 CORE FUNCTIONS ------------------ */}
        <section className="bg-[#f8fbff] py-20 px-6 border-y border-slate-200">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-[#002b6b] mb-6">
              Master the 6 Core Functions of Your Business!!!
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-lg">
              {[
                "Sales",
                "Marketing",
                "HR & Admin",
                "Operations",
                "Finance",
                "Leadership & Business Strategy",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-5 bg-white rounded-xl shadow-sm border text-center font-semibold"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------ MEMBERSHIP BENEFITS ------------------ */}
        <section className="max-w-6xl mx-auto py-20 px-6">
          <h2 className="text-3xl font-bold text-[#002b6b] mb-8">
            What Awaits You in the 1-Year BCH Membership?
          </h2>

          {/* Weekly Sessions */}
          <div className="mb-12">
  <h3 className="text-2xl font-semibold mb-4">
    1. Weekly Online Growth Sessions
  </h3>

  <p className="text-lg mb-4">
    Get real solutions to real business problems—every single week.
    <br /> <br />
    <strong>Master the 6 Core Business Functions:</strong>
  </p>

  <ul className="list-disc pl-6 space-y-3 text-lg">
    <li>
      <strong>Sales:</strong> Build predictable revenue and close more consistently.
    </li>
    <li>
      <strong>Marketing:</strong> Position your brand powerfully and generate quality leads.
    </li>
    <li>
      <strong>HR:</strong> Build a strong, motivated, high-performance team.
    </li>
    <li>
      <strong>Finance:</strong> Make confident financial decisions and ensure stability.
    </li>
    <li>
      <strong>Operations / Systems:</strong> Streamline processes and scale with ease.
    </li>
    <li>
      <strong>Leadership & Strategy:</strong> Think long-term and lead with clarity.
    </li>
  </ul>
</div>


          {/* Offline Trainings */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold mb-4">
              2. Yearly Two High-Impact Offline Business Trainings
            </h3>

                          <p>
                Networking with Top Entrepreneurs: Share ideas, thoughts, experience, and  Connect with like-minded individuals, and build meaningful relationships within an elite community of entrepreneurs.
              </p>
            
       
          </div>

          {/* Samagra App */}
         <div>
  <h3 className="text-2xl font-semibold mb-4">
    3. Exclusive Learning Through the Samagra App
  </h3>

  <ul className="list-disc pl-6 space-y-3 text-lg">
    <li>Watch all sessions anytime, anywhere.</li>
    <li>Reinforce learning and stay consistent.</li>
  </ul>
</div>

        </section>
      </main>
<FloatingAssessmentCTA />
      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}