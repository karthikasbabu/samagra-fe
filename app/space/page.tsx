"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Link from "next/link";



// ✅ COUNTER HOOK (must be above component)
const useRafCounter = (target: number, duration: number = 1200) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let start: number | null = null;
    const from = 0;
    const to = target;

    const step = (timestamp: number) => {
      if (start === null) start = timestamp;

      const progress = Math.min((timestamp - start) / duration, 1);
      setCurrent(Math.floor(from + (to - from) * progress));

      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [target, duration]);

  return current;
};


// Types for counters
type CounterValue = number | { start: number; end: number } | null;



export default function SpacePage() {
  
  // =======================
  //        STATS
  // =======================
  const stats = [
    { id: 1, value: 6, suffix: "+", text: "Years of fostering entrepreneurial growth" },
    { id: 2, value: 100, suffix: "+", text: "Global Entrepreneurs across diverse industries" },
    { id: 3, value: 8, suffix: "+", text: "Countries connected through one network" },
    { id: 4, value: 50, suffix: "+", text: "Learning Interventions every year" },

    // 🔥 RANGE item — animated!
    {
      id: 5,
      range: { start: 10, end: 2300 },
      text: "Turnover range of our member businesses",
    },
  ];



  // =======================
  //   CREATE COUNTER VALUES
  // =======================
const counters: CounterValue[] = stats.map((s) => {
  if ("value" in s && typeof s.value === "number") {
    return useRafCounter(s.value, 1200 + s.value * 10);
  }

  if ("range" in s) {
    return {
      start: useRafCounter(s.range.start, 1200),
      end: useRafCounter(s.range.end, 1800),
    };
  }

  return null;
});




  // =======================
  //   STATE FOR MODAL
  // =======================
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-white text-slate-900">

        {/* =====================
            HERO SECTION
        ====================== */}
        <header className="relative bg-gradient-to-r from-[#0F172A] via-[#08103a] to-[#0a244f] text-white">
          <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
            
            {/* HERO GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              
              {/* LEFT */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
              >
                <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight">SPACE</h1>

                <p className="mt-3 text-lg lg:text-xl text-slate-200 max-w-xl">
                  Premium | Global | Collaborative | Growth-oriented | Community of Entrepreneurs
                </p>

               <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
  <Link
    href="/contact"
    className="
      group
      inline-flex items-center gap-3 
      bg-[#00A9FF] 
      hover:bg-[#00bfff] 
      text-white px-6 py-3 
      rounded-full font-semibold shadow-lg 
      transition-all duration-300
      hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(0,169,255,0.55)]
    "
  >
    <span className="transition-all duration-300 group-hover:tracking-wide">
      Join SPACE
    </span>

    <ArrowRight
      size={18}
      className="transition-transform duration-300 group-hover:translate-x-2"
    />
  </Link>
</div>

              </motion.div>

              {/* RIGHT IMAGE */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="flex justify-center lg:justify-end"
              >
                <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                  <Image
                    src="/images/space-img.jpg"
                    alt="SPACE community"
                    width={900}
                    height={600}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </motion.div>
            </div>



            {/* =====================
                HIGHLIGHT STATS
            ====================== */}
            <section className="w-full py-16">
              <div
                className="
                  w-full px-6
                  grid 
                  grid-cols-1 
                  sm:grid-cols-2 
                  md:grid-cols-3 
                  lg:grid-cols-5 
                  gap-6 
                  place-items-center
                "
              >
                {stats.map((s, idx) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.06 * idx, duration: 0.4 }}
                    whileHover={{ scale: 1.05, translateY: -5 }}
                    className="
                      relative
                      w-[180px] h-[180px]
                      sm:w-[200px] sm:h-[200px]
                      lg:w-[230px] lg:h-[230px]
                      rounded-2xl
                      p-5 
                      flex flex-col justify-center items-center
                      text-center 
                      backdrop-blur-2xl
                      bg-white/10 
                      shadow-[0_8px_32px_rgba(0,0,0,0.25)]
                      border border-white/20
                      overflow-hidden
                    "
                  >

                    {/* Glow overlay */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />

                    
                    {/* CONTENT */}
                    <div className="relative z-10 text-white">

                      {/* Animated number */}
                      {"value" in s && typeof counters[idx] === "number" && (
                        <div className="text-4xl font-bold mb-2">
                          {counters[idx]}
                          {s.suffix}
                        </div>
                      )}

                      {/* Animated range */}
                      {"range" in s &&
                        counters[idx] !== null &&
                        typeof counters[idx] === "object" && (
                          <div className="text-4xl font-bold mb-2">
                            ₹{counters[idx].start} Cr – ₹
                            {counters[idx].end.toLocaleString()} Cr
                          </div>
                        )}

                      <div className="text-sm text-slate-200">{s.text}</div>
                    </div>

                  </motion.div>
                ))}
              </div>
            </section>
          </div>
        </header>



        {/* =====================
            WHY SECTION
        ====================== */}
        <section className="w-full bg-white py-16 px-6">
  <div className="max-w-7xl mx-auto">

            <div>
              <h2 className="text-4xl font-bold text-[#002b6b]">SPACE — An Ecosystem for Entrepreneurs</h2>

              <p className="mt-4 text-black md:text-lg leading-relaxed">
                SPACE stands as Kerala's finest and most exclusive community of visionary entrepreneurs.
                Bringing together entrepreneurs leading businesses from ₹10 Cr to ₹2,300 Cr across 8+ countries,
                SPACE builds a powerful ecosystem for collaborative learning and growth.
              </p>

              <h2 className="text-3xl font-bold mt-10 mb-4">Why Leaders Choose SPACE?</h2>

<div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
  {[
    {
      title: "Growth Thinking",
      desc: "Build a mindset that enables clarity, scale, and long-term success.",
    },
    {
      title: "Collaborative Learning",
      desc: "Learn from real entrepreneurs through shared wisdom and collective experience.",
    },
    {
      title: "Global Business Perspective",
      desc: "Gain exposure to international markets and world-class leadership practices across 9+ countries.",
    },
    {
      title: "Continuous Learning Culture",
      desc: "Stay future-ready with structured, ongoing learning interventions throughout the year.",
    },
    {
      title: "Ethical & People-First Leadership",
      desc: "Grow a business rooted in values, trust, and a strong focus on people.",
    },
  ].map((item) => (
    <div
      key={item.title}
      className="p-4 text-2xl border rounded-lg hover:shadow-md transition"
    >
      <div className="font-semibold">{item.title}</div>
      <div className="md:text-lg text-slate-600 mt-1">{item.desc}</div>
    </div>
  ))}
</div>
            </div>

          </div>
        </section>

        {/* FULL-WIDTH SPACE PROMISE SECTION */}
<section className="w-full bg-gradient-to-br from-[#F7FAFF] to-[#E6F6FF] py-16 px-6">
  <div className="max-w-7xl mx-auto">

    <div className="rounded-2xl p-8 shadow bg-white/60 backdrop-blur-md border border-white/50">
      <h3 className="font-bold text-2xl">The SPACE Promise</h3>

      <p className="mt-3 md:text-lg text-slate-700">
        Transforming entrepreneurs into future-ready leaders who build scalable, ethical, globally-competitive organizations.
      </p>

      <ul className="mt-5 text-base md:text-lg space-y-2 text-black-700">
        <li>1. <strong>Mission 2030</strong> : Guiding entrepreneurs to think big, set bold milestones, and grow with purpose.</li>
        <li>2. <strong>Preparing Entrepreneurs for IPO-Ready Growth</strong> : SPACE equips you with the mindset, systems, and strategies to build a business that's truly IPO-ready.</li>
        <li>3. <strong>Kerala Business to International Markets</strong> : SPACE has empowered entrepreneurs to enter, expand, and excel in international markets.
</li>
      </ul>

      <blockquote className="mt-5 italic text-lg text-slate-800 border-l-4 border-[#00A9FF] pl-4">
        <strong>"SPACE is a Bridge between Conventional Business and New Age Business and has a balanced approach to integrate the Best of both works"</strong>
        — <span className="font-semibold">Madhu Bhaskaran</span>
      </blockquote>
    </div>

  </div>
</section>



        {/* =====================
            CTA SECTION
        ====================== */}
        <section className="bg-gradient-to-r from-[#08103a] to-[#002B6B] text-white py-12">
          <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
            
            <div>
              <h3 className="text-2xl font-bold">Ready to transform your business?</h3>
              <p className="text-slate-200 mt-2 max-w-xl">
                Join SPACE or learn more about ELH — a curated path to scale, systems and leadership.
              </p>
            </div>

            <div className="flex gap-4">
             <Link
  href="/contact"
  className="px-6 py-3 rounded-full bg-white text-[#08103a] font-semibold inline-block"
>
  Contact Us
</Link>

              <a href="/services/samagra-elh" className="px-6 py-3 rounded-full border border-white text-white">
                Explore ELH
              </a>
            </div>

          </div>
        </section>




      </div>

      <Footer />
    </>
  );
}
