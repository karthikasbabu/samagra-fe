"use client";

import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CalendarDays, IndianRupee, Clock, Target } from "lucide-react";
import styles from "./webinar.module.css";
import ChatbotPage from "../chatbot/page";
import WhatsAppButton from "../components/WhatsAppButton";
import FloatingAssessmentCTA from "../components/FloatingAssessmentCTA";

declare global {
  interface Window {
    Cashfree: new (options: { mode: "sandbox" | "production" }) => CashfreeInstance;
  }
}

interface CashfreeInstance {
  checkout(options: { paymentSessionId: string; redirectTarget?: "_self" | "_blank" }): Promise<unknown>;
}

type Session = {
  schedule: number;
  date: string;
  comment: string;
};

type Webinar = {
  webinar_id: number;
  webinar_hash: string;
  title: string;
  description: string;
  schedules?: string[];
  sessions: Session[];
  registration_fee?: number;
  registration_currency?: string;
};

export default function WebinarListPage() {
  const [webinars, setWebinars] = useState<Webinar[]>([]);
  const [selectedWebinar, setSelectedWebinar] = useState<Webinar | null>(null);

  const [cashfree, setCashfree] = useState<CashfreeInstance | null>(null);
  const [loading, setLoading] = useState(true);
  const [sessionsLoading, setSessionsLoading] = useState(false);
  const [paying, setPaying] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
    company: "",
    date: "",
    price: "",
  });

  // Cashfree
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://sdk.cashfree.com/js/v3/cashfree.js";
    script.async = true;
    script.onload = () => {
      if ("Cashfree" in window) setCashfree(new window.Cashfree({ mode: "sandbox" }));
    };
    document.body.appendChild(script);
  }, []);

  // ----------------------------
  // STATIC WEBINARS (REPLACES API)
  // ----------------------------
  useEffect(() => {
    const staticWebinars: Webinar[] = [
      {
        webinar_id: 101,
        webinar_hash: "abc123",
        title: "Mastering AI for Business Growth",
        description: "Learn how AI tools can automate workflows, boost sales, and transform your business.",
        registration_fee: 199,
        registration_currency: "INR",
        sessions: [
          {
            schedule: 1,
            date: "2025-12-05 08:00 PM",
            comment: "Evening Batch",
          },
          {
            schedule: 2,
            date: "2025-12-08 11:00 AM",
            comment: "Morning Batch",
          },
        ],
      },
      {
        webinar_id: 102,
        webinar_hash: "xyz998",
        title: "Digital Marketing Blueprint 2025",
        description: "A complete step-by-step guide to building powerful digital marketing funnels.",
        registration_fee: 149,
        registration_currency: "INR",
        sessions: [
          {
            schedule: 1,
            date: "2025-12-10 07:00 PM",
            comment: "Live Session",
          },
          {
            schedule: 2,
            date: "2025-12-13 05:00 PM",
            comment: "Weekend Batch",
          },
        ],
      },
      {
        webinar_id: 103,
        webinar_hash: "lmn555",
        title: "Build & Monetize Your Personal Brand",
        description: "Learn how to grow your personal brand using social media and content strategy.",
        registration_fee: 99,
        registration_currency: "INR",
        sessions: [
          {
            schedule: 1,
            date: "2025-12-15 06:30 PM",
            comment: "Evening Class",
          },
        ],
      },
    ];

    setWebinars(staticWebinars);
    setLoading(false);
  }, []);

  // ----------------------------
  // STATIC SESSION LOADER (REPLACES API)
  // ----------------------------
  const loadWebinarSessions = (webinar: Webinar) => {
    setSessionsLoading(true);

    setSelectedWebinar({
      ...webinar,
      registration_fee: webinar.registration_fee ?? 0,
      registration_currency: webinar.registration_currency ?? "INR",
      sessions: webinar.sessions ?? [],
    });

    setFormData((prev) => ({
      ...prev,
      price: String(webinar.registration_fee ?? 0),
      date: "",
    }));

    setTimeout(() => setSessionsLoading(false), 300);
  };



  // Payment
  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaying(true);

    try {
      const payRes = await fetch("/api/book-webinar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          amount: Number(formData.price),
          webinarId: selectedWebinar?.webinar_id,
          scheduleId: parseInt(formData.date, 10),
        }),
      });

      const payData = await payRes.json();
      const sessionId = payData?.payment_session_id;

      if (!sessionId) {
        alert("Payment session missing");
        setPaying(false);
        return;
      }

      await cashfree?.checkout({
        paymentSessionId: sessionId,
        redirectTarget: "_self",
      });
    } catch (err) {
      alert("Payment error");
      console.error(err);
    }

    setPaying(false);
  };

  if (loading) return <p className="text-center py-20 animate-pulse">Loading...</p>;

  return (
    <>
      <Navbar />

      {/* HERO */}
      <div className={styles.webinarpage}>
        <section className={styles.hero}>
          <h1 className="text-4xl font-semibold animate-fadein">Join Our Upcoming Webinars</h1>
          <p className="animate-fadein-slow mt-2">Learn from experts, explore insights, and grow your skills.</p>
        </section>

     <section className="container mx-auto px-4 py-10 max-w-5xl">
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

    {/* LEFT — IMAGE */}
    <div className="rounded-2xl overflow-hidden shadow-xl">
      <img
        src="/images/webinar-image.jpeg"
        alt="Webinar Learning Outcomes"
        className="w-full h-full object-cover"
      />
    </div>

    {/* RIGHT — CONTENT */}
    <div className="space-y-6">
      <h2 className="text-3xl md:text-4xl font-bold text-[#ffff] leading-tight">
      Enroll now at just ₹99—Multiply Your Growth in Revenue, Profit & Cash!
      </h2>

      <h5 className="text-3xl md:text-2xl font-bold text-[#ffff] leading-tight">
     Are you an entrepreneur looking to scale your business faster and smarter?
      </h5>

      <p className="text-[#ffff] text-lg">
      Join our powerful Webinar by Mr.Madhu Bhaskaran – Business Strategist & Coach.
      </p>

        {/* <div className="bg-gray-50 rounded-xl p-5 border space-y-3">

Title 
  <div className="flex items-center gap-2">
    <Target className="text-[#04016C]" size={20} />
    <p className="font-semibold text-lg">
      Webinar Details
    </p>
  </div> 

  {/* Date & Time
  <div className="flex items-center gap-4 text-gray-700 text-lg">

    <div className="flex items-center gap-1">
      <CalendarDays size={18} />
      <span>5th Feb 2026</span>
    </div>

    <div className="flex items-center gap-1">
      <Clock size={18} />
      <span>7:00 PM - 9:00 PM</span>
    </div>

  </div> 

  {/* Price 
  <div className="flex items-center gap-1 text-[#04016C] font-bold text-xl">
    <IndianRupee size={20} />
    <span>99 Only</span>
  </div> 

</div>*/}


      {/* REGISTER BUTTON */}
      <motion.a
        href="https://event.webinarjam.com/kkrmy/register/lrpmgax?webinar_id=7"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Register for Goal Setting Webinar 2026"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="inline-flex items-center justify-center px-8 py-4 rounded-full
                   bg-gradient-to-r from-[#200f77] to-[#2f9dcd]
                   text-white font-semibold shadow-lg text-lg"
      >
        Register Now
      </motion.a>

       <h6 className="text-2xl md:text-xl font-bold text-[#ffff] leading-tight">
     Who should attend?
      </h6>
      <h6 className="text-2xl md:text-lg font-bold text-[#ffff]">
    Entrepreneurs & Business owners only
      </h6>
      <h6 className="text-2xl md:text-xl font-bold text-[#ffff] leading-tight">
     Don&apos;t miss this opportunity to transform your business growth. <br/>
      Register Now and secure your seat!
      </h6>
    </div>

  </div>
</section> 

     {/* <section className="container mx-auto px-4 py-10 max-w-5xl">
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

    {/* LEFT — IMAGE 
    <div className="rounded-2xl overflow-hidden shadow-xl">
      <img
        src="/images/webinar-image.jpeg"   // 👈 your image
        alt="Webinar 2026"
        className="w-full h-full object-cover"
      />
    </div>

    {/* RIGHT — CONTENT 
    <div className="space-y-6">
      <h2 className="text-3xl md:text-4xl font-bold text-[#ffff] leading-tight">
        Fundamentals of BUSINESS — LIVE WEBINAR in TAMIL
      </h2>

      <p className="text-[#ffff] text-lg">
        Get clear on your goals, finances & growth path in this power-packed
        <span className="font-semibold"> LIVE webinar!</span>
      </p>

    <div className="bg-gray-50 rounded-xl p-5 border space-y-3">

  {/* Title
  <div className="flex items-center gap-2">
    <Target className="text-[#04016C]" size={20} />
    <p className="font-semibold text-lg">
      Webinar Details
    </p>
  </div>

  {/* Date & Time
  <div className="flex items-center gap-4 text-gray-700 text-lg">

    <div className="flex items-center gap-1">
      <CalendarDays size={18} />
      <span>19th Feb 2026</span>
    </div>

    <div className="flex items-center gap-1">
      <Clock size={18} />
      <span>7:00 PM - 9:30 PM</span>
    </div>

  </div>

  {/* Price 
  <div className="flex items-center gap-1 text-[#04016C] font-bold text-xl">
    <IndianRupee size={20} />
    <span>99 Only</span>
  </div>

</div>


     <motion.a
  href="https://payments.cashfree.com/forms/FundamentalsWebsite"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Register for Goal Setting Webinar 2026"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-gradient-to-r from-[#200f77] to-[#2f9dcd] text-white font-semibold shadow-lg text-lg"
>
  Register Now
</motion.a>
    </div>
  </div>
</section>
} */}


      </div>
<FloatingAssessmentCTA />
      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}
