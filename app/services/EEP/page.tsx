"use client";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { motion } from "framer-motion";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import ChatbotPage from "@/app/chatbot/page";
import FloatingAssessmentCTA from "@/app/components/FloatingAssessmentCTA";

export default function EmployeeEmpowermentPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white">
        {/* HERO SECTION */}
        <section className="relative w-full bg-gradient-to-r from-[#0a1a3a] to-[#003071] text-white py-20 px-6">
          <div className="max-w-6xl mx-auto text-center mt-30">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-extrabold leading-tight"
            >
             Employee Empowerment Program
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-slate-200"
            >
              Employees are a company&apos;s most valuable asset and must be empowered
              and equipped to reach their full potential!
            </motion.p>
          </div>
        </section>

        {/* IMAGE SECTION
        <section className="w-full py-12 px-6 flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-xl max-w-4xl"
          >
            <Image
              src="/images/course-bg_edited_edited_edited.jpg"
              alt="Employee Empowerment"
              width={1400}
              height={700}
              className="w-full h-auto object-cover"
            />
          </motion.div>
        </section> */}

        {/* INTRO SECTION */}
        <section className="max-w-6xl mx-auto px-6 py-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-[#002b6b] text-center"
          >
            Empower your Human Assets!
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-6 text-lg text-slate-700 leading-relaxed max-w-4xl mx-auto text-center"
          >
            We have designed a comprehensive one-day training program to help
            organizations effectively empower their employees and help them
            become effective leaders, communicators, and collaborators within
            their organizations.
          </motion.p>
        </section>

        {/* TOPICS SECTION */}
        <section className="max-w-6xl mx-auto px-6 py-12">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-[#002b6b] mb-6"
          >
            The course covers the following essential topics:
          </motion.h3>

          <ul className="space-y-4 text-lg text-slate-700 leading-relaxed">
            <motion.li
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              className="flex gap-3"
            >
              <span className="text-[#00a9ff] text-xl mt-1">•</span>
              <span>
                Strategies for enhancing workplace productivity and creating a
                positive work environment.
              </span>
            </motion.li>

            <motion.li
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45 }}
              viewport={{ once: true }}
              className="flex gap-3"
            >
              <span className="text-[#00a9ff] text-xl mt-1">•</span>
              <span>
                Techniques for becoming a highly valued employee within the
                organization.
              </span>
            </motion.li>

            <motion.li
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="flex gap-3"
            >
              <span className="text-[#00a9ff] text-xl mt-1">•</span>
              <span>
                Methods for improving communication within the workplace.
              </span>
            </motion.li>

            <motion.li
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55 }}
              viewport={{ once: true }}
              className="flex gap-3"
            >
              <span className="text-[#00a9ff] text-xl mt-1">•</span>
              <span>
                Approaches for fostering mutual growth and development between
                the employee and the organization.
              </span>
            </motion.li>

            <motion.li
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex gap-3"
            >
              <span className="text-[#00a9ff] text-xl mt-1">•</span>
              <span>
                Insights on how to effectively collaborate and achieve teamwork
                success.
              </span>
            </motion.li>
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
